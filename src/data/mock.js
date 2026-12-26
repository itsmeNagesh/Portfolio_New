

export const personalInfo = {
  name: "Nagesh Kumar Kushwaha",

  role: "Network Engineer | IT Support Engineer ",

  tagline:
    "Designing, Configuring & Troubleshooting Reliable Enterprise Network Infrastructure",

  bio:
    "Network Engineer with hands-on experience in IT infrastructure management, network administration, system troubleshooting, and enterprise technical support. Skilled in Cisco networking technologies, routing and switching, VLANs, trunking, inter-VLAN routing, static routing, OSPF, EIGRP, BGP, DHCP, DNS, and network troubleshooting. Familiar with Cisco IOS, Windows Server administration, Linux fundamentals, and network security concepts. Currently advancing networking expertise through CCNP-level studies, with a focus on enterprise networking, security, and firewall technologies. Passionate about building reliable, secure, and scalable network infrastructures.",

  email: "nagesh91555@gmail.com",
  phone: "+91-9155548512",
  location: "Bihar, India",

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

  // Additional Technical Skills
  { name: "Microsoft Office", level: 85, category: "IT Support" },
  { name: "IT Helpdesk & Technical Support", level: 90, category: "IT Support" },
  { name: "Ticketing System Management", level: 85, category: "IT Support" },
  { name: "Remote Desktop Support", level: 85, category: "IT Support" },
  { name: "User Account & Password Management", level: 85, category: "IT Support" },
  { name: "Endpoint & Device Management", level: 85, category: "IT Support" },
  { name: "Printer & Peripheral Support", level: 80, category: "IT Support" },
  { name: "JavaScript ", level: 70, category: "Additional Skills" },
  { name: "SQL & DBMS", level: 80, category: "Additional Skills" },
  { name: "Java ", level: 70, category: "Additional Skills" },
  { name: "Git & GitHub", level: 75, category: "Additional Skills" }

  // System Administration
,
  { name: "Linux Fundamentals", level: 75, category: "System Admin" },
  { name: "Active Directory Basics", level: 75, category: "System Admin" },
  { name: "Hardware & Software Troubleshooting", level: 90, category: "IT Support" },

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
      "Practiced network security fundamentals including Access Control Lists, traffic filtering, network segmentation, and secure device management. Developed foundational knowledge of enterprise firewall technologies,  Fortinet.",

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
    year: "Oct 2024 – Nov 2026",

    title: "Network Technician / IT Support",

    company: "Sanskar Educational Group, Ghaziabad, India",

    description:
      "Managed LAN/WAN, routers, switches, Wi-Fi and DHCP/DNS services. Configured Cisco devices with IP addressing, VLANs, trunk ports, static routing, SSH and basic OSPF. Performed fault isolation using ping, traceroute, interface checks and routing-table verification. Supported Microsoft 365, Outlook, user accounts, printers and shared resources. Resolved network, hardware and software faults through on-site support and maintained configuration records, documentation and IT asset information."
  },

  {
    id: 2,
    year: "May 2023 – Jun 2024",

    title: "IT Support Engineer",

    company: "Agicent Technologies, Noida, India",

    description:
      "Troubleshot LAN, DNS, DHCP, internet and Wi-Fi issues. Installed and supported Windows systems, applications, printers and peripherals. Supported users with system configuration, email/Outlook setup and application issues. Performed preventive maintenance and maintained hardware and software inventory."
  }

];


export const socialLinks = {
  fiverr: "#placeholder-fiverr",
  upwork: "#placeholder-upwork",
  twitter: "#placeholder-twitter",
  email: "mailto:nagesh91555@gmail.com"
};

