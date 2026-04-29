import react from "react";

const About = () => {
    return (

        <div style={{ textAlign: "center", padding: "50px" }}>

            <h2>My Name is:</h2>

            <h1>Benvictor Wamaru</h1>

            <h2>Who am I?</h2>

            <p>
                Hello! I'm a student currently studying Software Development in Moringa School. 
                I believe that life is all about learning and growing, and I enjoy trying out different activities 
                to keep things exciting. Whether it's reading, cooking, or traveling,
                My goal is to gain the necessary skills needed and to be able to use in the gaming industry.
                I'm always eager to discover new experiences and share them with others.

            </p>


            <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVyc29ufGVufDB8fDB8fHww&w=1000&q=80" alt="profile" className="profile-pic"
                style={{ 
                maxWidth: "100%", 
                height: "auto" 
            }}
            />
        </div>
    );
};

export default About;
