

export const personalInfo = {
  name: "Nagesh Kumar Kushwaha",

  role: "Network Engineer",

  tagline:
    "Designing, Configuring & Troubleshooting Reliable Enterprise Network Infrastructure",

  bio:
    "Network Engineer with hands-on experience in IT infrastructure management, network administration, system troubleshooting, and enterprise technical support. Skilled in Cisco networking technologies, routing and switching, VLANs, trunking, inter-VLAN routing, static routing, OSPF, EIGRP, BGP, DHCP, DNS, and network troubleshooting. Familiar with Cisco IOS, Windows Server administration, Linux fundamentals, and network security concepts. Currently advancing networking expertise through CCNP-level studies, with a focus on enterprise networking, security, and firewall technologies. Passionate about building reliable, secure, and scalable network infrastructures.",

  email: "nagesh91555@gmail.com",
  phone: "+91-9155548512",
  location: "Ghaziabad, India",

  availability:
    "Open to Network Engineer, NOC Engineer, Network Support & Network Administrator Roles (India & Abroad)"
};

export const skills = [

  // Routing & Switching
  { name: "Cisco Routing & Switching", level: 90, category: "Networking" },
  { name: "VLAN & Inter-VLAN Routing", level: 90, category: "Networking" },
  { name: "Trunking & EtherChannel", level: 85, category: "Networking" },
  { name: "Static & Default Routing", level: 90, category: "Networking" },
  { name: "OSPF", level: 85, category: "Routing Protocols" },
  { name: "EIGRP", level: 82, category: "Routing Protocols" },
  { name: "BGP", level: 80, category: "Routing Protocols" },
  { name: "Route Redistribution", level: 78, category: "Routing Protocols" },
  { name: "ACL & Prefix Lists", level: 82, category: "Networking" },

  // Network Services
  { name: "DHCP & DHCP Relay", level: 90, category: "Network Services" },
  { name: "DNS", level: 85, category: "Network Services" },
  { name: "NAT & PAT", level: 85, category: "Network Services" },
  { name: "IPv4 & IPv6 Addressing", level: 90, category: "Network Services" },
  { name: "Subnetting & VLSM", level: 90, category: "Network Services" },
  { name: "HSRP & Gateway Redundancy", level: 75, category: "Networking" },

  // Network Security
  { name: "Network Security Fundamentals", level: 80, category: "Security" },
  { name: "Cisco ACL", level: 82, category: "Security" },
  { name: "Firewall Fundamentals", level: 75, category: "Security" },
  { name: "Palo Alto Firewall", level: 65, category: "Security" },
  { name: "Fortinet Firewall", level: 65, category: "Security" },

  // Network Troubleshooting & Tools
  { name: "Network Troubleshooting", level: 90, category: "Tools" },
  { name: "Cisco IOS CLI", level: 90, category: "Tools" },
  { name: "Cisco Packet Tracer", level: 90, category: "Tools" },
  { name: "GNS3", level: 80, category: "Tools" },
  { name: "Wireshark Fundamentals", level: 70, category: "Tools" },

  // System Administration
  { name: "Windows Administration", level: 88, category: "System Admin" },
  { name: "Linux Fundamentals", level: 75, category: "System Admin" },
  { name: "Active Directory Basics", level: 75, category: "System Admin" },
  { name: "Hardware & Software Troubleshooting", level: 90, category: "IT Support" },

  // Additional Technical Skills
  { name: "Microsoft 365", level: 85, category: "IT Support" },
  { name: "SQL & DBMS", level: 80, category: "Additional Skills" },
  { name: "Java & Spring Boot Basics", level: 70, category: "Additional Skills" },
  { name: "Git & GitHub", level: 75, category: "Additional Skills" }

];


export const projects = [

  {
    id: 1,
    title: "Enterprise Network Design & Implementation",

    description:
      "Designed and configured a multi-router and multi-switch enterprise network using Cisco technologies. Implemented VLANs, trunking, inter-VLAN routing, static routing, OSPF, EIGRP, and BGP. Configured DHCP services, network segmentation, and connectivity between multiple LAN environments. Performed end-to-end network troubleshooting and connectivity verification.",

    techStack: [
      "Cisco Routers & Switches",
      "VLAN",
      "Inter-VLAN Routing",
      "OSPF",
      "EIGRP",
      "BGP",
      "DHCP",
      "Cisco IOS"
    ],

    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",

    github: "#",
    demo: "#",
    featured: true
  },

  {
    id: 2,
    title: "Dynamic Routing & Network Connectivity Lab",

    description:
      "Implemented dynamic routing protocols including OSPF, EIGRP, and BGP in multi-router topologies. Practiced route redistribution, default routing, route filtering, prefix lists, route maps, and path selection. Verified routing tables, analyzed routing behavior, and resolved network reachability issues.",

    techStack: [
      "OSPF",
      "EIGRP",
      "BGP",
      "Route Redistribution",
      "Prefix Lists",
      "Route Maps",
      "GNS3",
      "Cisco IOS"
    ],

    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",

    github: "#",
    demo: "#",
    featured: true
  },

  {
    id: 3,
    title: "Network Security & Firewall Configuration",

    description:
      "Practiced network security fundamentals including Access Control Lists, traffic filtering, network segmentation, and secure device management. Developed foundational knowledge of enterprise firewall technologies, including Palo Alto and Fortinet.",

    techStack: [
      "Cisco ACL",
      "Network Security",
      "Fortinet",
      "SSH",
      "Traffic Filtering"
    ],

    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",

    github: "#",
    demo: "#",
    featured: false
  },

  {
    id: 4,
    title: "IT Infrastructure & System Administration",

    description:
      "Managed IT infrastructure, hardware and software troubleshooting, operating system installation, LAN connectivity, printer configuration, user support, and system maintenance. Supported daily IT operations and resolved technical issues across multiple systems.",

    techStack: [
      "Windows Administration",
      "LAN/WAN",
      "DHCP",
      "DNS",
      "Hardware Troubleshooting",
      "System Administration"
    ],

    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80",

    github: "#",
    demo: "#",
    featured: false
  }

];


export const services = [

  {
    id: 1,
    title: "Network Configuration & Management",

    description:
      "Cisco router and switch configuration, VLAN implementation, trunking, inter-VLAN routing, IP addressing, and enterprise network connectivity management.",

    icon: "Network"
  },

  {
    id: 2,
    title: "Routing & Switching Solutions",

    description:
      "Configuration and troubleshooting of static routing, OSPF, EIGRP, BGP, route redistribution, and enterprise routing infrastructure.",

    icon: "Route"
  },

  {
    id: 3,
    title: "Network Security & Firewall",

    description:
      "Fundamental network security implementation, ACL configuration, traffic filtering, secure device access, and firewall technologies.",

    icon: "ShieldCheck"
  },

  {
    id: 4,
    title: "IT Infrastructure & System Administration",

    description:
      "Windows administration, hardware and software troubleshooting, LAN/WAN support, system maintenance, DHCP, DNS, and end-user technical support.",

    icon: "Server"
  }

];



export const experience = [

  {
    id: 1,
    year: "Aug 2024 – Aug 2026",

    title: "Network Technician",

    company: "Sanskar Educational Group, Ghaziabad",

    description:
      "Managed campus IT infrastructure and provided technical support across multiple departments. Configured and maintained LAN/WAN connectivity, IP addressing, DHCP, DNS, routers, Wi-Fi, and network printers. Performed hardware and software troubleshooting, operating system installation, system maintenance, and user access management. Supported Microsoft 365, Google Workspace, and basic Active Directory operations."
  },

  {
    id: 2,
    year: "June 2023 – July 2024",

    title: "Software Developer",

    company: "Agicent Technologies, Noida",

    description:
      "Provided technical support for hardware, software, operating systems, and network connectivity issues. Managed system configurations, OS deployment, user access controls, and troubleshooting activities. Supported internal teams and clients while maintaining service-level targets and ensuring reliable IT operations."
  }

];


export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/nagesh-kumar-kushwaha-1b22a5231/",
  github: "#placeholder-github",
  fiverr: "#placeholder-fiverr",
  upwork: "#placeholder-upwork",
  twitter: "#placeholder-twitter",
  email: "mailto:nagesh91555@gmail.com"
};

