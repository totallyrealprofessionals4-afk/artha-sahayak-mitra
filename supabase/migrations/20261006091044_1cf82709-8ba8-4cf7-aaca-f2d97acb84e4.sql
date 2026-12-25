REVOKE EXECUTE ON FUNCTION public.has_role(uuid,public.app_role) FROM PUBLIC,anon;
REVOKE EXECUTE ON FUNCTION public.touch_updated_at() FROM PUBLIC,anon,authenticated;
CREATE POLICY "Service only limiter" ON public.report_submission_limits FOR ALL TO service_role USING(true) WITH CHECK(true);