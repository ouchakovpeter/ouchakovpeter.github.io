import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

function ProjectPage() {
    const { projectId } = useParams();
    const project = projects[projectId];

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [projectId]);

    if (!project || !project.details) {
        return (
            <section className="project-hero">
                <h1>Project not found</h1>
                <Link to="/">Back to home</Link>
            </section>
        );
    }

    const Details = project.details;

    return (
        <>
            <header>
                <nav className="navbar">
                    <Link to="/" className="logo">Peter Ouchakov</Link>

                    <ul className="nav-links">
                        <li><Link to="/">Home</Link></li>
                        <li><a href="/#projects">Projects</a></li>
                    </ul>
                </nav>
            </header>

            <section className="section project-content">
                <Details />
            </section>

            <footer>
                <p>© 2026 Peter Ouchakov</p>
            </footer>
        </>
    );
}

export default ProjectPage;