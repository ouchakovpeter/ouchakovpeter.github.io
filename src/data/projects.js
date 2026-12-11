//import game from "../projects/game.mdx";
import homelab from "../projects/homelab.mdx";

export const projects = {
  portfolio: {
    title: "Portfolio Website",
    description: "This website! Built with React, hosted on GitHub Pages, and served from my own domain. Designed to showcase software projects, technical interests, and ongoing development work. I enjoyed building the site and learning new things along the way.",
    technologies: ["JavaScript, HTML, CSS, JSX, React, Node.js, WebGL, UI Design, Web Hosting"],
    github: "https://github.com/ouchakovpeter/ouchakovpeter.github.io",
  },
  pos: {
    title: "DragonEndPOS | Café Point of Sale System",
    description: "A desktop point-of-sale system for a café, built in C++ and Qt as a team project for COMP 3004. Customers, kitchen staff, cashiers, and managers each get their own interface. It covers online ordering, a kitchen order queue, the full order lifecycle including cancellations and refunds, loyalty points, and menu price management. All data is stored in SQLite and mapped back into domain objects. The system was designed with a UML subsystem decomposition to keep coupling low and cohesion high.",
    technologies: ["C++", "Qt", "SQLite", "SQL", "UML", "Object-Oriented Design", "Software Architecture", "Design Patterns"],
    github: "https://github.com/ouchakovpeter/DragonEndPOS-D2",
    images: ["/assets/projects/dragon_endpos.webp"],
    //details: pos,
  },
  game: {
    title: "RTS Java Project",
    description: "An ongoing pseudo 3D isometric town-building and management game built in Java. Features a custom game engine with procedural terrain. I’m planning on adding resources, buildings, and population systems, combining simulation mechanics with real-time rendering. Developed as a long-term project to explore game architecture, graphics programming, and interactive systems. Inspired by Clash of Clans and other RTS games.",
    technologies: ["Java, OpenGL, GLSL, Game Development, Graphics Programming, Simulation Systems, Object-Oriented Programming"],
    github: "https://github.com/ouchakovpeter/CivGame",
    images: ["/assets/projects/civgame-1.webp"],
    //details: game,
  },
  moviedatabase: {
    title: "Movie Database Project",
    description: "A movie database web application built with Python, Flask, and SQLite as part of COMP 3005, Database Management Systems. Includes a browser-based interface for interacting with movie data, alongside database initialization, schema management, and sample records.",
    technologies: ["Python, Flask, SQLite, SQL, HTML, CSS, Database Design"],
    github: "https://github.com/ouchakovpeter/Movie_Database",
    images: ["/assets/projects/movie_database-1.webp"],
  },
  antquisition: {
    title: "AntQuisition",
    description: "A collaborative game development project created for COMP 1501, Intro to Computer Game Design. Built with Godot, the project combines gameplay scripts, godot scenes, audio, and custom assets into an interactive application. Developed as part of a team-based course project, providing experience with game development workflows and project organization.",
    technologies: ["Godot, GDScript, Game Development, UI Design, Asset Integration, Asset Design, Git, Team Collaboration"],
    github: "https://github.com/Uvernes/COMP1501FinalProject",
    images: ["/assets/projects/antquisition-1.webp"],
  },
  homelab: {
    title: "Self-Hosted Homelab Infrastructure + Self-Hosted VPN Infrastructure",
    description: "Designed and deployed a self-hosted Linux server environment for secure remote access, application hosting, and network management. Configured a WireGuard VPN for encrypted connectivity between devices and private network resources, alongside network routing, firewall rules, and port forwarding. Built a containerized environment using Docker to host backend services, development tools, and game servers. Managed infrastructure remotely through SSH, troubleshooting network connectivity and service accessibility while maintaining a flexible environment for future expansion.",
    technologies: ["Linux, WireGuard, Docker, SSH, Networking, TCP/IP, Firewall Configuration, Network Routing, Server Administration "],
    details: homelab,
  },
};