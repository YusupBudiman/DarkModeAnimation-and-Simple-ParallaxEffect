import "./ParallaxEffect.css";
import LinkImages from "../LinkImages/LinkImages";
import effect from "./effext";
import { useState } from "react";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

const ParallaxEffect = () => {
  const [Mode, setMode] = useState("8%");

  function handleClick() {
    setMode((Mode) => !Mode);
  }

  let toggleClassCheck = Mode
    ? [
        "8%",
        "linear-gradient(to top, #d2e2fb 30%, #86a8db)",
        "80%",
        "0",
      ]
    : [
        "80%",
        "linear-gradient(to top, #808da2 30%, #294671)",
        "8%",
        "1"
      ];

  return (
    <>
      <script src={effect} />
      <header>
        <h1>Logo</h1>
        <nav>
          <a href="" className="active">
            Home
          </a>
          <a href="">About</a>
          <a href="">Services</a>
          <a href="">Contact</a>
          <button className="mode" onClick={handleClick}>
            {Mode ? <LightModeIcon /> : <DarkModeIcon />}
          </button>
        </nav>
      </header>

      <section
        className="home"
        style={{ background: `${toggleClassCheck[1]}` }}
      >
        <span
          className="sun"
          id="sun"
          style={{ top: `${toggleClassCheck[0]}` }}
        ></span>
        <span
          className="moon"
          id="moon"
          style={{ top: `${toggleClassCheck[2]}` }}
        ></span>
        <div className="star" style={{opacity:`${toggleClassCheck[3]}`}} >
          <span className="star1"></span>
          <span className="star2"></span>
          <span className="star3"></span>
          <span className="star4"></span>
          <span className="star5"></span>
          <span className="star6"></span>
          <span className="star7"></span>
          <span className="star8"></span>
        </div>
        <span className="bird" id="bird"></span>
        <img src={LinkImages.mount2} alt="" className="mount2" />
        <img src={LinkImages.mount1} alt="" className="mount1" />
        <img src={LinkImages.bush2} alt="" className="bush2" />

        <h1 className="title" id="title">
          Name Product
        </h1>
        <img src={LinkImages.bush1} alt="" className="bush1" />
        <img src={LinkImages.leaf2} alt="" className="leaf2" id="leaf2" />
        <img src={LinkImages.leaf1} alt="" className="leaf1" id="leaf1" />
      </section>

      <section className="about">
        <h1>Parallax About</h1> <br />
        <p>
          Knowing how to write a paragraph is incredibly important. It’s a basic
          aspect of writing, and it is something that everyone should know how
          to do. There is a specific structure that you have to follow when
          you’re writing a paragraph. This structure helps make it easier for
          the reader to understand what is going on. Through writing good
          paragraphs, a person can communicate a lot better through their
          writing. When you want to write a paragraph, most of the time you
          should start off by coming up with an idea.
        </p>
        <br />
        <p>
          After you have your idea or topic, you can start thinking about
          different things you can do to expand upon that idea. You should only
          finish the paragraph when you’ve finished covering everything you want
          about that idea. There are a few helpful tips and tricks you can learn
          to help you write a paragraph. The examples below are a great way for
          you to see how a paragraph is written and the structure that they
          follow. You can also take courses to teach you how to write proper
          paragraphs. The Udemy course, Quality Paragraph and Essay Writing,
          does just as the name suggests and it teaches you how to writing a
          great paragraph for your essays.
        </p>
        <br />
        <p>
          After you have your idea or topic, you can start thinking about
          different things you can do to expand upon that idea. You should only
          finish the paragraph when you’ve finished covering everything you want
          about that idea. There are a few helpful tips and tricks you can learn
          to help you write a paragraph. The examples below are a great way for
          you to see how a paragraph is written and the structure that they
          follow. You can also take courses to teach you how to write proper
          paragraphs. The Udemy course, Quality Paragraph and Essay Writing,
          does just as the name suggests and it teaches you how to writing a
          great paragraph for your essays.
        </p>
        <br />
        <p>
          After you have your idea or topic, you can start thinking about
          different things you can do to expand upon that idea. You should only
          finish the paragraph when you’ve finished covering everything you want
          about that idea. There are a few helpful tips and tricks you can learn
          to help you write a paragraph. The examples below are a great way for
          you to see how a paragraph is written and the structure that they
          follow. You can also take courses to teach you how to write proper
          paragraphs. The Udemy course, Quality Paragraph and Essay Writing,
          does just as the name suggests and it teaches you how to writing a
          great paragraph for your essays.
        </p>
        <br />
        <p>
          After you have your idea or topic, you can start thinking about
          different things you can do to expand upon that idea. You should only
          finish the paragraph when you’ve finished covering everything you want
          about that idea. There are a few helpful tips and tricks you can learn
          to help you write a paragraph. The examples below are a great way for
          you to see how a paragraph is written and the structure that they
          follow. You can also take courses to teach you how to write proper
          paragraphs. The Udemy course, Quality Paragraph and Essay Writing,
          does just as the name suggests and it teaches you how to writing a
          great paragraph for your essays.
        </p>
        <br />
        <p>
          Knowing how to write a paragraph is incredibly important. It’s a basic
          aspect of writing, and it is something that everyone should know how
          to do. There is a specific structure that you have to follow when
          you’re writing a paragraph. This structure helps make it easier for
          the reader to understand what is going on. Through writing good
          paragraphs, a person can communicate a lot better through their
          writing. When you want to write a paragraph, most of the time you
          should start off by coming up with an idea. After you have your idea
          or topic, you can start thinking about different things you can do to
          expand upon that idea. You should only finish the paragraph when
          you’ve finished covering everything you want about that idea. There
          are a few helpful tips and tricks you can learn to help you write a
          paragraph. The examples below are a great way for you to see how a
          paragraph is written and the structure that they follow. You can also
          take courses to teach you how to write proper paragraphs. The Udemy
          course, Quality Paragraph and Essay Writing, does just as the name
          suggests and it teaches you how to writing a great paragraph for your
          essays.
        </p>
        <br />
        <p>
          Knowing how to write a paragraph is incredibly important. It’s a basic
          aspect of writing, and it is something that everyone should know how
          to do. There is a specific structure that you have to follow when
          you’re writing a paragraph. This structure helps make it easier for
          the reader to understand what is going on. Through writing good
          paragraphs, a person can communicate a lot better through their
          writing. When you want to write a paragraph, most of the time you
          should start off by coming up with an idea. After you have your idea
          or topic, you can start thinking about different things you can do to
          expand upon that idea. You should only finish the paragraph when
          you’ve finished covering everything you want about that idea. There
          are a few helpful tips and tricks you can learn to help you write a
          paragraph. The examples below are a great way for you to see how a
          paragraph is written and the structure that they follow. You can also
          take courses to teach you how to write proper paragraphs. The Udemy
          course, Quality Paragraph and Essay Writing, does just as the name
          suggests and it teaches you how to writing a great paragraph for your
          essays.
        </p>
      </section>
    </>
  );
};

export default ParallaxEffect;
