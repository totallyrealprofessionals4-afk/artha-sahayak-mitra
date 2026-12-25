CREATE TABLE public.workshop_sessions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 title text NOT NULL,
 starts_at timestamptz NOT NULL,
 venue text NOT NULL,
 published boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.workshop_sessions TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.workshop_sessions TO authenticated;
GRANT ALL ON public.workshop_sessions TO service_role;
ALTER TABLE public.workshop_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published upcoming workshops" ON public.workshop_sessions FOR SELECT TO anon, authenticated USING (published AND starts_at > now());
CREATE POLICY "Administrator workshop schedule" ON public.workshop_sessions FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TABLE public.workshop_registrations (
 id uuid PRIMARY KEY,
 session_id uuid NOT NULL REFERENCES public.workshop_sessions(id),
 participant_name text NOT NULL,
 email text NOT NULL,
 phone text NOT NULL DEFAULT '',
 consent boolean NOT NULL,
 email_status text NOT NULL DEFAULT 'not_configured',
 created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(session_id,email)
);
GRANT SELECT ON public.workshop_registrations TO authenticated;
GRANT ALL ON public.workshop_registrations TO service_role;
ALTER TABLE public.workshop_registrations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Administrator registrations" ON public.workshop_registrations FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TABLE public.workshop_registration_limits (
 fingerprint text PRIMARY KEY,
 window_start timestamptz NOT NULL,
 attempts integer NOT NULL
);
GRANT ALL ON public.workshop_registration_limits TO service_role;
ALTER TABLE public.workshop_registration_limits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service registration limiter" ON public.workshop_registration_limits FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE FUNCTION public.register_workshop(p_id uuid,p_session_id uuid,p_name text,p_email text,p_phone text,p_fingerprint text) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE n integer; existing_id uuid;
BEGIN
 IF length(trim(p_name)) < 1 OR length(p_name)>100 OR length(p_email)>254 OR length(p_phone)>20 THEN RAISE EXCEPTION 'Invalid registration'; END IF;
 SELECT id INTO existing_id FROM public.workshop_registrations WHERE id=p_id AND session_id=p_session_id AND email=lower(trim(p_email));
 IF existing_id IS NOT NULL THEN RETURN existing_id; END IF;
 PERFORM 1 FROM public.workshop_sessions WHERE id=p_session_id AND published AND starts_at>now() FOR SHARE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Workshop unavailable'; END IF;
 INSERT INTO public.workshop_registration_limits VALUES(p_fingerprint,now(),1) ON CONFLICT(fingerprint) DO UPDATE SET attempts=CASE WHEN workshop_registration_limits.window_start<now()-interval '1 hour' THEN 1 ELSE workshop_registration_limits.attempts+1 END,window_start=CASE WHEN workshop_registration_limits.window_start<now()-interval '1 hour' THEN now() ELSE workshop_registration_limits.window_start END RETURNING attempts INTO n;
 IF n>5 THEN RAISE EXCEPTION 'Registration limit reached'; END IF;
 INSERT INTO public.workshop_registrations(id,session_id,participant_name,email,phone,consent) VALUES(p_id,p_session_id,trim(p_name),lower(trim(p_email)),trim(p_phone),true);
 RETURN p_id;
END $$;
REVOKE ALL ON FUNCTION public.register_workshop(uuid,uuid,text,text,text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.register_workshop(uuid,uuid,text,text,text,text) TO service_role;