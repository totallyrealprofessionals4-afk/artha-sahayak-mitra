export type TeamHead = {
  name: string;
  title: string;
  photo: string;
};

export type TeamMember = {
  name: string;
  school: string;
  photo: string;
};

export type TeamDepartment = {
  name: string;
  heads: TeamHead[];
  members: TeamMember[];
};

export type TeamData = {
  coo: TeamHead[];
  departments: TeamDepartment[];
};

export const teamData: TeamData = {
  coo: [{ name: "Vivan Sugla", title: "Chief Operating Officer", photo: "/team/vivan-sugla.webp" }],
  departments: [
    {
      name: "Social Media",
      heads: [
        {
          name: "Yuvraj Agarwal",
          title: "Head of Social Media",
          photo: "/team/yuvraj-agarwal.webp",
        },
      ],
      members: [
        { name: "Myra Asif", school: "Modern High School", photo: "/team/myra-asif.webp" },
        { name: "Dhanvi Patel", school: "Modern High School", photo: "/team/dhanvi-patel.webp" },
        {
          name: "Shourya Singhania",
          school: "La Martiniere for Boys",
          photo: "/team/shourya-singhania.webp",
        },
        {
          name: "Aaradhya Kanoria",
          school: "RP Goenka International School",
          photo: "/team/aaradhya-kanoria.webp",
        },
        { name: "Andrew Baid", school: "La Martiniere for Boys", photo: "/team/andrew-baid.webp" },
      ],
    },
    {
      name: "Strategy and Partnerships",
      heads: [
        {
          name: "Navya Kyal",
          title: "Chief Strategy and Partnerships Officer",
          photo: "/team/navya-kyal.webp",
        },
      ],
      members: [
        {
          name: "Sartaj Singh Chandok",
          school: "La Martiniere for Boys",
          photo: "/team/sartaj-singh-chandok.webp",
        },
        {
          name: "Ishaan Raj Bhutta",
          school: "La Martiniere for Boys",
          photo: "/team/ishaan-raj-bhutta.webp",
        },
      ],
    },
    {
      name: "Marketing",
      heads: [
        {
          name: "Reha Goenka",
          title: "Co-Chief Marketing Officer",
          photo: "/team/reha-goenka.webp",
        },
        {
          name: "Shaira Dalmia",
          title: "Co-Chief Marketing Officer",
          photo: "/team/shaira-dalmia.webp",
        },
      ],
      members: [
        {
          name: "Udayan Hazra",
          school: "La Martiniere for Boys",
          photo: "/team/udayan-hazra.webp",
        },
        {
          name: "Devansh Kundra",
          school: "La Martiniere for Boys",
          photo: "/team/devansh-kundra.webp",
        },
        { name: "Andrew Baid", school: "La Martiniere for Boys", photo: "/team/andrew-baid.webp" },
        {
          name: "Saanvi Sarawgi",
          school: "RP Goenka International School",
          photo: "/team/saanvi-sarawgi.webp",
        },
        {
          name: "Divika Jhunjhunwala",
          school: "RP Goenka International School",
          photo: "/team/divika-jhunjhunwala.webp",
        },
        {
          name: "Shree Narayan Bajaj",
          school: "La Martiniere for Boys",
          photo: "/team/shree-narayan-bajaj.webp",
        },
      ],
    },
    {
      name: "Human Resources",
      heads: [
        {
          name: "Shaurya Vardhan Saraf",
          title: "Chief Human Resources Officer",
          photo: "/team/shaurya-vardhan-saraf.webp",
        },
      ],
      members: [
        {
          name: "Vivaan Palriwal",
          school: "La Martiniere for Boys",
          photo: "/team/vivaan-palriwal.webp",
        },
        { name: "Arfia Shahid", school: "St. John's Diocesan", photo: "/team/arfia-shahid.webp" },
        {
          name: "Vedant Chaterjee",
          school: "La Martiniere for Boys",
          photo: "/team/vedant-chaterjee.webp",
        },
        {
          name: "Rajveer Vasisht",
          school: "La Martiniere for Boys",
          photo: "/team/rajveer-vasisht.webp",
        },
      ],
    },
    {
      name: "Tech",
      heads: [
        {
          name: "Stav Sengupta",
          title: "Co-Chief Technology Officer",
          photo: "/team/stav-sengupta.webp",
        },
        {
          name: "Krishiv Rungta",
          title: "Co-Chief Technology Officer",
          photo: "/team/krishiv-rungta.webp",
        },
      ],
      members: [
        {
          name: "Aryamn Bagaria",
          school: "La Martiniere for Boys",
          photo: "/team/aryamn-bagaria.webp",
        },
        {
          name: "Vivaan Palriwal",
          school: "La Martiniere for Boys",
          photo: "/team/vivaan-palriwal.webp",
        },
        {
          name: "Kkrishang Bhavishi",
          school: "La Martiniere for Boys",
          photo: "/team/kkrishang-bhavishi.webp",
        },
        {
          name: "Shivank Jalan",
          school: "RP Goenka International School",
          photo: "/team/shivank-jalan.webp",
        },
        {
          name: "Saksham Singhi",
          school: "Don Bosco Park Circus",
          photo: "/team/saksham-singhi.webp",
        },
      ],
    },
    {
      name: "Workshops",
      heads: [
        { name: "Ishaan Khemka", title: "Head of Workshops", photo: "/team/ishaan-khemka.webp" },
        { name: "Arjun Kothari", title: "Head of Workshops", photo: "/team/arjun-kothari.webp" },
      ],
      members: [
        {
          name: "Vivaan Goenka",
          school: "La Martiniere for Boys",
          photo: "/team/vivaan-goenka.webp",
        },
        {
          name: "Atishay Patni",
          school: "La Martiniere for Boys",
          photo: "/team/atishay-patni.webp",
        },
        {
          name: "Ranvir Agarwal",
          school: "La Martiniere for Boys",
          photo: "/team/ranvir-agarwal.webp",
        },
        {
          name: "Gaurika Saraogi",
          school: "The Heritage School",
          photo: "/team/gaurika-saraogi.webp",
        },
        {
          name: "Vriddhi Khemka",
          school: "Modern High School",
          photo: "/team/vriddhi-khemka.webp",
        },
        {
          name: "Saanvi Fatehpuria",
          school: "Modern High School",
          photo: "/team/saanvi-fatehpuria.webp",
        },
        {
          name: "Kriti Surana",
          school: "La Martiniere for Girls",
          photo: "/team/kriti-surana.webp",
        },
        {
          name: "Jahnvi Nahata",
          school: "La Martiniere for Girls",
          photo: "/team/jahnvi-nahata.webp",
        },
        {
          name: "Vihaan Purohit",
          school: "La Martiniere for Boys",
          photo: "/team/vihaan-purohit.webp",
        },
      ],
    },
    {
      name: "Events and Logistics",
      heads: [
        {
          name: "Aarav Khandelwal",
          title: "Head of Events and Logistics",
          photo: "/team/aarav-khandelwal.webp",
        },
      ],
      members: [
        {
          name: "Vivaan Goenka",
          school: "La Martiniere for Boys",
          photo: "/team/vivaan-goenka.webp",
        },
        {
          name: "Vihaan Joshi",
          school: "La Martiniere for Boys",
          photo: "/team/vihaan-joshi.webp",
        },
        {
          name: "Devansh Kundra",
          school: "La Martiniere for Boys",
          photo: "/team/devansh-kundra.webp",
        },
        {
          name: "Atishay Patni",
          school: "La Martiniere for Boys",
          photo: "/team/atishay-patni.webp",
        },
        {
          name: "Ansh Agarwal",
          school: "La Martiniere for Boys",
          photo: "/team/ansh-agarwal.webp",
        },
      ],
    },
    {
      name: "Research and Impact",
      heads: [
        {
          name: "Samyra Jalan",
          title: "Head of Research and Impact",
          photo: "/team/samyra-jalan.webp",
        },
      ],
      members: [
        {
          name: "Uttsav Mundra",
          school: "RP Goenka International School",
          photo: "/team/uttsav-mundra.webp",
        },
        {
          name: "Ishika Bansal",
          school: "RP Goenka International School",
          photo: "/team/ishika-bansal.webp",
        },
        {
          name: "Ivyan Chowdhary",
          school: "RP Goenka International School",
          photo: "/team/ivyan-chowdhary.webp",
        },
      ],
    },
  ],
};
