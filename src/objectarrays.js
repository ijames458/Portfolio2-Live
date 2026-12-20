import { Vector3 } from 'three';
import { ToDefault, ToTarget } from './tweenanimations';
import { startingPos, startingRot, monitorView, laptopView, laptopRotation, phoneView, phoneRotation } from './main';
export var navButtonOBJs = [
    {
        "id": "monNav",
        "MoveTo": function (cam, group, duration, monHTML, lapHTML, phnHTML, activeButtons) {
            ToTarget(monitorView, startingRot, cam, group, duration, monHTML, activeButtons);
            var lapWindows = document.getElementsByClassName("abWindow");
            lapHTML.style.visibility = "hidden";
            for (var i = 0; i < lapWindows.length; i++) {
                lapWindows[i].style.visibility = "hidden";
            }

            phnHTML.style.visibility = "hidden";
        },
        "DefaultPos": new Vector3(0.085, 5.58, 3),
        "DefaultRot": new Vector3(0, 0, 0),
        "DefaultScl": new Vector3(1, 1, 1),
        "DefTextXPos": -0.42,

        "activeScl": new Vector3(0.07, 0.04, 0.1),
        "activeTextPos": -0.55,
        "activeTextScl": new Vector3(1.35, 2.2, 1),

        "lapPos": new Vector3(-0.66, 0.18, -1.2),
        "lapRot": new Vector3(0, 0, 0),

        "phnPos": new Vector3(-0.22, -1.2, -0.4),
        "phnRot": new Vector3(0, 0, -0.1),


        "ActiveText": "<",
        "ActiveTextAlt": ">",
        "DefaultText": "Projects"
    },
    {
        "id": "lapNav",
        "MoveTo": function (cam, group, duration, monHTML, lapHTML, phnHTML, activeButtons) {
            ToTarget(laptopView, laptopRotation, cam, group, duration, lapHTML, activeButtons);
            var monWindows = document.getElementsByClassName("monWindows")
            monHTML.style.visibility = "hidden";
            for (var i = 0; i < monWindows.length; i++) {
                monWindows[i].style.visibility = "hidden";
            }

            phnHTML.style.visibility = "hidden";
        },
        "DefaultPos": new Vector3(-1.9, 4.95, 3),
        "DefaultRot": new Vector3(0, 0, 0),
        "DefaultScl": new Vector3(1, 1, 1),
        "DefTextXPos": -0.49,

        "activeScl": new Vector3(0.12, 0.07, 0.1),
        "activeTextPos": -0.32,
        "activeTextScl": new Vector3(0.6, 1, 1),

        "monPos": new Vector3(-0.24, -0.185, -1.2),
        "monRot": new Vector3(0, 0, 0),

        "phnPos": new Vector3(-0.27, -1.2, -0.2),
        "phnRot": new Vector3(0, 0, 0.05),

        "ActiveText": "<",
        "DefaultText": "About Me",
    },
    {
        "id": "phnNav",
        "MoveTo": function (cam, group, duration, monHTML, lapHTML, phnHTML, activeButtons) {
            ToTarget(phoneView, phoneRotation, cam, group, duration, phnHTML, activeButtons);
            var monWindows = document.getElementsByClassName("monWindows")
            monHTML.style.visibility = "hidden";
            for (var i = 0; i < monWindows.length; i++) {
                monWindows[i].style.visibility = "hidden";
            }

            var lapWindows = document.getElementsByClassName("abWindow");
            lapHTML.style.visibility = "hidden";
            for (var i = 0; i < lapWindows.length; i++) {
                lapWindows[i].style.visibility = "hidden";
            }
        },
        "DefaultPos": new Vector3(2.65, 4.5, 3),
        "DefaultRot": new Vector3(0, 0, 0),
        "DefaultScl": new Vector3(1, 1, 1),
        "DefTextXPos": -0.41,

        "activeScl": new Vector3(0.18, 0.098, 0.2),
        "activeTextPos": -0.2,
        "activeTextScl": new Vector3(0.45, 0.8, 1),

        "monPos": new Vector3(0.235, -0.185, -1.2),
        "monRot": new Vector3(0, 0, 0),

        "lapPos": new Vector3(-0.45, -0.185, -1.2),
        "lapRot": new Vector3(0, 0, 0),

        "DefaultText": "Contact",
    },
    {
        "id": "defaultNav",
        "MoveTo": function (cam, group, duration, monHTML, lapHTML, phnHTML, activeButtons) {
            ToDefault(startingPos, startingRot, cam, group, duration, activeButtons);
            var monWindows = document.getElementsByClassName("monWindows")
            monHTML.style.visibility = "hidden";
            for (var i = 0; i < monWindows.length; i++) {
                monWindows[i].style.visibility = "hidden";
            }

            var lapWindows = document.getElementsByClassName("abWindow");
            lapHTML.style.visibility = "hidden";
            for (var i = 0; i < lapWindows.length; i++) {
                lapWindows[i].style.visibility = "hidden";
            }
            phnHTML.style.visibility = "hidden";
        }
    }
]

export var windowRatios = [
    {
        "Name": "Projects",
        "HbWRatio": 1.36150234742, //For every 1px of window height change, this value is applied to the button width (Calculated by dividing the change between button width values from one window height value to another)
        "HbPRatio": 0.68544600939, //For every 1px of window height change, this value is applied to the button left position (Calculated by dividing the change between button left position values from one window height value to another)
        "WbPRatio": 0.5, //For every 1px of window width change, this value is applied to the button left position (Calculated by dividing the change between button left position values from one window width value to another)
    },
    {
        "Name": "About",
        "HbWRatio": 1.01020408163, //For every 1px of window height change, this value is applied to the button width (Calculated by dividing the change between button width values from one window height value to another)
        "HbPRatio": 0.52342704149, //For every 1px of window height change, this value is applied to the button left position (Calculated by dividing the change between button left position values from one window height value to another)
        "WbPRatio": 0.5, //For every 1px of window width change, this value is applied to the button left position (Calculated by dividing the change between button left position values from one window width value to another)
    },
    {
        "Name": "Contact",
        "HbWRatio": 0.22535211267, //For every 1px of window height change, this value is applied to the button width (Calculated by dividing the change between button width values from one window height value to another)
        "HbPRatio": 0.11267605633, //For every 1px of window height change, this value is applied to the button left position (Calculated by dividing the change between button left position values from one window height value to another)
        "WbPRatio": 0.5, //For every 1px of window width change, this value is applied to the button left position (Calculated by dividing the change between button left position values from one window width value to another)
    }
]

export var projectOBJs = [
    {
        "id": "P1",
        "Name": "Phoenix One",
        "ProjectBackImg": "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(62, 63, 65, 1) 97%), linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(62, 63, 65, 1) 97%), url('./Images/Projects/P1/p1-6.JPG') no-repeat",
        "Developers": "https://lstandsforwinner.studio/",
        "StudioLogo": "LSW-Logo.png",
        "StudioBackground": "rgba(0, 0, 0, 1)",
        "Release": "Demo Released: November 2023",
        "Link": "https://lstandsforwinner.itch.io/phoenix-one-demo",
        "About": "A 2D Run-and-Gun Game combining puzzle, quick thinking and action. Run, Jump, Glide, Dash and Shoot your way through numerous puzzling and high-octane alien encounters, as you rush to salvage the fate of the Phoenix One mission and preserve hope for humanity.",
        "Accolades": "L Stands for Winner was chosen to present Phoenix One at the 2023 SXSW Games exhibition in Sydney as part of the student showcase on behalf of Macquarie University, recieving very positive feedback from other students and established industry figures.",
        "RoleAct": "For this project, I was both a developer and designer, focusing on the character's movement system and the design of the levels. The movement and the levels had to be designed in a way that complemented each other and that allowed the game to achieve the fast-paced and fluid to play. In terms of programming, I was responsible for creating the internal systems required for the player controller, making use of Unity's physics system to create a force-based approach. I spent a lot of time refining each compontent of the player's moveset so that it felt quick and responsive, such as the left-right movement having very little acceleration and decelleration times to allow for quick direction changes, and little-to-no end-lag being implemented on the character's moveset so multiple movement options could be chained together. On Level design, to fit with our design philosophy of fast and fluid movement combined with aspects of critical thinking, I ensured that the levels contained terrain features that would encourage the player to combine their movement and ballistics to solve each enemy encounter, such as using the terrain geometry to set up a certain shot, or dashing to another position to get an enemy to face you and expose its rear to an oncoming projectile.",
        "BackgroundCol": "rgba(62, 63, 65, 1)",
        "TextCol": "rgba(255, 255, 255, 1)",
        "ImagesLocation": "Projects/P1/",
        "Gallery": [
            "p1-1.JPG", "p1-2.JPG", "p1-3.JPG", "p1-4.JPG", "p1-5.JPG", "p1-6.JPG"
        ]
    },
    {
        "id": "FCH",
        "Name": "Fetch!",
        "ProjectBackImg": "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(174, 202, 214, 1) 97%), linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(174, 202, 214, 1) 97%), url('./Images/Projects/FCH/fch-3.JPG') no-repeat",
        "Developers": "https://www.youtube.com/@PastaBlasterStudios",
        "StudioLogo": "pastablaster-portfolio-icon.png",
        "StudioBackground": "rgba(255, 255, 255, 1)",
        "Release": "Released: October 2026",
        "Link": "https://ijames-458.itch.io/fetch",
        "About": "A 2D Platformer game about catching a ball. Navigate the terrain and keep bouncing the ball up in the air until you can catch it at the end!",
        "Accolades": "",
        "RoleAct": "After I made a decision to improve my working habits and self-discipline, I decided to get to work on what is now my second solo game project! The aim of this project was to get something finished and published, rather than something complex and technically impressive, which is why this project is rather simple in terms of mechanics and design. However, it still contains plenty of features, including character movement, adjustable difficulty, multiple levels, and perhaps most importantly of all, a published, playable version! I also learnt a lot of new things with this project, perhaps most notably pixel art and animations, which ended up taking the most of project development time, but ended up looking very good for a first attempt, at least in my opinion. Despite its intended simplicity, there were still plenty of challenges that I managed to overcome, such as code architecture and save/loading systems.",
        "BackgroundCol": "rgba(174, 202, 214, 1)",
        "TextCol": "rgba(0, 0, 0, 1)",
        "ImagesLocation": "Projects/FCH/",
        "Gallery": [
            "fch-1.JPG", "fch-2.JPG", "fch-3.JPG", "fch-4.JPG", "fch-5.JPG", "fch-6.JPG"
        ]
    },
    {
        "id": "PLN",
        "Name": "Thread the Ring",
        "ProjectBackImg": "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(255, 255, 255, 1) 97%), linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(255, 255, 255, 1) 97%), url('./Images/Projects/PLN/ttrtitle.webp') no-repeat",
        "Developers": "https://www.youtube.com/@PastaBlasterStudios",
        "StudioLogo": "pastablaster-portfolio-icon.png",
        "StudioBackground": "rgba(255, 255, 255, 1)",
        "Release": "Finished: 2020",
        "Link": "",
        "About": "A 3D Game putting your flight skills to the test! Twist, Turn and soar your way around around the stage, flying through all of the rings in order to make it to the finish line!",
        "Accolades": "This project acheived a mark of 100/100 for the major-work section of the HSC Industrial Technology: Multimedia unit.",
        "RoleAct": "This was my first solo project which I made for my final assignment for my industrial tech class in Year 12. It included the production of custom flight physics, a collision system for the plane and obstacles, a raycast-based scoring system for the rings, high-score systems, level progression functionality, custom UI and more. In terms of 3D Development, it included the production of the plane, islands, rings, obstacles, etc. Developing it solo was a huge learning curve, given that I was responsible for almost everything that went into it, and especially as I had never programmed anything before at the time, but I was more than up for the challenge. I tried to keep the flying mechanics to a more arcade-y level, as my inspiration was Pilotwings on the NES. The project was kept to a low-poly style, both in terms of personal preference and the limit of what my laptop could handle at the time.",
        "BackgroundCol": "rgba(255, 255, 255, 1)",
        "TextCol": "rgba(0, 0, 0, 1)",
        "ImagesLocation": "Projects/PLN/",
        "Gallery": [
            "ttrtitle.webp", "ttrgame.webp", "fl1.webp", "fl2.webp", "fl4.webp", "fl5.webp"
        ]
    },
    {
        "id": "BSC",
        "Name": "Beachside Campfire",
        "ProjectBackImg": "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(0, 0, 0, 1) 97%), linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(0, 0, 0, 1) 97%), url('./Images/Projects/BSC/bsc-5.JPG') no-repeat",
        "Developers": "https://unitguides.mq.edu.au/unit_offerings/156343/unit_guide",
        "StudioLogo": "macqlogo.webp",
        "StudioBackground": "rgba(255, 255, 255, 1)",
        "Release": "Finished: November 2023",
        "Link": "", //Not-available-right-now
        "About": "A unique VR experience designed to assist a user in getting ready for sleep. Relax and doze off as you 'watch' the comforting lightshow of a beach-side campfire in front of you, listening to a carefully constructed sleep-inducing soundscape.",
        "Accolades": "This project was chosen by Liminal VR to be put up for commercial use on their store for a short time after development was finished.",
        "RoleAct": "My roles for this project were developer and audio engineer. This was definitely the most unique project I've ever been part of; a VR project about preparing the user for sleep, which they would use with their eyes closed. My most significant contributions were via the development of the audio playing system, taking in tracks provided from a list and regulating when and how many tracks were playing at once. On sound design, I was responsible for recording, mixing and implementing various audio tracks that combined together to create a non-intrusive, subtle audioscape that aimed to make the user feel relaxed enough to feel sleepy. This included sounds such as ocean noises without the crashing of waves, fire sounds without the peaking and crackling of the fire, subtle narration and chatting that allowed the user to feel comforted without feeling distracted by the sounds.",
        "BackgroundCol": "rgba(0, 0, 0, 1)",
        "TextCol": "rgba(255, 255, 255, 1)",
        "ImagesLocation": "Projects/BSC/",
        "Gallery": [
            "bsc-1.JPG", "bsc-2.JPG", "bsc-3.JPG", "bsc-4.JPG", "bsc-5.JPG", "bsc-6.JPG"
        ]
    },
    {
        "id": "AWS",
        "Name": "Anti-Wraith-Stroopwafeller",
        "ProjectBackImg": "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(98, 62, 66, 1) 97%), linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(98, 62, 66, 1) 97%), url('./Images/Projects/AWS/AWS-1.JPG') no-repeat",
        "Developers": "https://lstandsforwinner.studio/",
        "StudioLogo": "LSW-Logo.png",
        "StudioBackground": "rgba(0, 0, 0, 1)",
        "Release": "Ongoing!",
        "Link": "",
        "About": "An infinite-onslaught high-octane PvE game! Armed with otherworld-ly upgrades and your trusty and only-slightly-peculiar waffle-based weapon, run and gun down endless hoards of invading wraiths as you try and protect the gateway to the overworld!",
        "Accolades": "This project was originally developed in one week for a self-imposed game jam, with the randomly-chosen themes of Ad-Infinitum, Wraith and Stroopwafel! After arriving at the self-imposed deadline, we liked the concept enough that we decided to keep going on the project to try and properly flesh it out.",
        "RoleAct": "My primary role for this game-jam-turned-project is developer. For this project, I had to do a lot of research into pathfinding algorithms, as we planned on making each wraith use its own pathfinder script to navigate to the target. Thankfully, Unity has an in-built pathfinding system, known as navmesh, which simplified a lot of the development process. I had a lot to learn about A* pathfinding, though, as that is the primary algorithm that the navmesh system uses. I was also responsible for various other bits around the project, such as the game states and designing and composing all the different waves.",
        "BackgroundCol": "rgba(98, 62, 66, 1)",
        "TextCol": "rgba(255, 255, 255, 1)",
        "ImagesLocation": "Projects/AWS/",
        "Gallery": [
            "", "", "", "", "", ""
        ]
    },
    {
        "id": "ANT",
        "Name": "The Very Hungry Antepillar",
        "ProjectBackImg": "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(61, 45, 29, 1) 97%), linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(61, 45, 29, 1) 97%), url('./Images/Projects/ANT/ant-3.JPG') no-repeat",
        "Developers": "https://lstandsforwinner.studio/",
        "StudioLogo": "LSW-Logo.png",
        "StudioBackground": "rgba(0, 0, 0, 1)",
        "Release": "Released: 2024",
        "Link": "https://lstandsforwinner.itch.io/the-very-hungry-anterpillar",
        "About": "A 2.5D Game at a small scale! Crawl and Weave your way through numerous obstacles and collect as much bread as you can to avoid running out of energy, and avoid getting squashed by the boot!",
        "Accolades": "This project was produced for the GMTK Game Jam, a 4-day Game Jam with the theme of Built to Scale.",
        "RoleAct": "My role for this game-jam project was 3D artist. Due to the theme of this game jam being 'Built to Scale', and so we decided to make a game from the perspective of an ant, hence making the scale of the in-game environment very small. Naturally this meant designing and modelling the 3D objects to match how they might appear to something or someone of that size, with tall and imposing profiles, exaggerated detail, etc.",
        "BackgroundCol": "rgba(61, 45, 29, 1)",
        "TextCol": "rgba(255, 255, 255, 1)",
        "ImagesLocation": "Projects/ANT/",
        "Gallery": [
            "ant-1.JPG", "ant-2.JPG", "ant-3.JPG", "ant-4.JPG", "ant-5.JPG", "ant-6.JPG"
        ]
    },
    {
        "id": "SPC",
        "Name": "Personal Space",
        "ProjectBackImg": "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(10, 6, 20, 1) 97%), linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(10, 6, 20, 1) 97%), url('./Images/Projects/SPC/spc-3.JPG') no-repeat",
        "Developers": "https://lstandsforwinner.studio/",
        "StudioLogo": "LSW-Logo.png",
        "StudioBackground": "rgba(0, 0, 0, 1)",
        "Release": "Released: 2023",
        "Link": "https://lstandsforwinner.itch.io/personal-space",
        "About": "A 3D Top-Down Game combining situational awareness and tight movement. Fly around in the depths of space while avoiding the spaceships trying to 're-enter' your atmosphere and avoid 're-entering' all the other planets while you're at it.",
        "Accolades": "This project was produced for MQ Game Jams, a 48-Game Jam with the theme of Re-Entry. It won the people's choice award, and would then go on to be chosen to be displayed at Macquarie University's annual astrononmy night as part of their interactives exhibition.",
        "RoleAct": "My role for this game-jam project was 3D artist. Since the models for this Game Jam were objects required to be avoided, and the project in general was very low-poly, not much detailling was given to them as the player wouldn't really be paying much more attention to them other than registering that they needed to be avoided, so the modelling and design was pretty basic. I did, however, take much inspiration from the Space Shuttle for the spaceship's design.",
        "BackgroundCol": "rgba(10, 6, 20, 1)",
        "TextCol": "rgba(255, 255, 255, 1)",
        "ImagesLocation": "Projects/SPC/",
        "Gallery": [
            "spc-1.JPG", "spc-2.JPG", "spc-3.JPG", "spc-4.JPG", "spc-5.JPG", "spc-6.JPG"
        ]
    },
    {
        "id": "BSM",
        "Name": "Basement Game",
        "ProjectBackImg": "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(77, 82, 88, 1) 97%), linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 59%, rgba(77, 82, 88, 1) 97%), url('./Images/Projects/BSM/bsm-5.JPG') no-repeat",
        "Developers": "https://lstandsforwinner.studio/",
        "StudioLogo": "LSW-Logo.png",
        "StudioBackground": "rgba(0, 0, 0, 1)",
        "Release": "Released: 2023",
        "Link": "https://lstandsforwinner.itch.io/basement-game",
        "About": "A 2.5D Automation Game set in the shadows of a basement. Combine, Produce, Sell and Submit different elements from the periodic table via purchasing and contructing a complex network of small alchemy machines.",
        "Accolades": "This project was produced for the 15th Pirate Software Game Jam, a 14-day Game Jam with the themes of Alchemy and Shadows.",
        "RoleAct": "My role for this game-jam project was 3D artist. As this was a 2.5D automation game, all the models had to be quite small in order to make sure that, in the inevitable situation where there were many models on the screen at once, they weren't too obstructive. To match the theme of this game, which was all about pretending to be an alchemist by using rickety, old, discount, do-it-yourself machines, I tried to replicate this using basic objects and designs to make them look 'primitive'.",
        "BackgroundCol": "rgba(77, 82, 88, 1)",
        "TextCol": "rgba(255, 255, 255, 1)",
        "ImagesLocation": "Projects/BSM/",
        "Gallery": [
            "bsm-1.JPG", "bsm-2.JPG", "bsm-3.JPG", "bsm-4.JPG", "bsm-5.JPG", "bsm-6.JPG"
        ]
    }
]

export var projectLinkOBJs = [
    {
        "id": "studio",
        "Open": function (link) {
            window.open(link, "_blank").focus();
        }
    },
    {
        "id": "playLink",
        "Open": function (link) {
            window.open(link, "_blank").focus();
        }
    }
]

export var propertySelectors = [
    {
        "id": "aboutButton",
        "scrollValue": "-2"
    },
    {
        "id": "galleryButton",
        "scrollValue": "2"
    }


]

export var smallProjectOBJs = [
    {
        "id": "MTV",
        "Name": "Project Name: Mountain Valley",
        "Type": "Type of project: 3D Model",
        "Finish": "Finished: July 2018",
        "Desc": "One of my very first modelling projects were these snow-covered mountains. Unfortunately, with it being done a long time ago, I don't remember much of the actual modelling process, but I do know that it was pretty much the absolute limit of what my laptop could handle.",
        "ImagesLocation": "SmallProjects/Mount/",
        "Gallery": [
            "mountains.webp", "mountains2.webp", "mountains3.webp", "mountains4.webp", "mountains5.webp", "mountains6.webp"
        ]
    },
    {
        "id": "VPW",
        "Name": "Project Name: VaporWave",
        "Type": "Type of project: 3D Animation",
        "Finish": "Finished: April 2019",
        "Desc": "My first try with randomly-generating terrain combined with an interest in the vaporwave aesthetic resulted in this scene. I turned this into an animation using by turning the generated mesh into an array and then just moving the camera though everything, and then resetting the camera back to its original point when it got to the end of the array so it looked infinite.",
        "ImagesLocation": "SmallProjects/VPW/",
        "Gallery": [
            "vaporwave.webm", "vaporwave2.webp", "vaporwave3.webp", "vaporwave4.webp", "vaporwave5.webp", "vaporwave6.webp"
        ]
    },
    {
        "id": "WII",
        "Name": "Project Name: Wii U",
        "Type": "Type of project: 3D Model",
        "Finish": "Finished: August 2024",
        "Desc": "My role for L Stands for Winner was focused more on 3D art at the time of making this, and so I thought I'd model stuff in my room as practice for all the game jams we were doing. This was one such example!",
        "ImagesLocation": "SmallProjects/WiiU/",
        "Gallery": [
            "wiiu.webp", "wiiu2.webp", "wiiu3.webp", "wiiu4.webp", "wiiu5.webp", "wiiu6.webp"
        ]
    },
    {
        "id": "TRN",
        "Name": "Project Name: Train Station",
        "Type": "Type of project: 3D Model",
        "Finish": "Finished: August 2024",
        "Desc": "While mostly following a tutorial, I made this as practice for ongoing game jam projects with L Stands for Winner. This small project involved a lot of experimentation with modifiers, such as array, mirror, skin, etc.",
        "ImagesLocation": "SmallProjects/Train/",
        "Gallery": [
            "trainstation.webp", "trainstation2.webp", "trainstation3.webp", "trainstation4.webp", "trainstation5.webp", "trainstation6.webp"
        ]
    },
    {
        "id": "MVC",
        "Name": "Project Name: Moving Cube",
        "Type": "Type of project: 3D Animation",
        "Finish": "Finished: available November 2023",
        "Desc": "My first attempt at combining 3D animation with simulation in another instance of practice for game jams. I'm not sure what exactly made my mind settle on creating this exact animation, and it was my first time really trying to get to grips with Blender's animation tab, which included everything from the dope sheet to the action tab to the graph editor.",
        "ImagesLocation": "SmallProjects/Cube/",
        "Gallery": [
            "cube.webm", "cubepic1.webp", "cubepic2.webp", "cubepic3.webp", "cubepic4.webp", "cubepic5.webp"
        ]
    },
    {
        "id": "DPB",
        "Name": "Project Name: Departure Board",
        "Type": "Type of project: 3D Animation",
        "Finish": "Finished: April 2025",
        "Desc": "Using geometry nodes is very complicated, but very interesting. Funnily enough, this project was only supposed to be the board itself, but after finishing it, I thought it would be nice to give it its own scene to make the whole render look better. While I couldn't completely replicate it, the scene is based on a real station that exists somewhere!",
        "ImagesLocation": "SmallProjects/Board/",
        "Gallery": [
            "board.webm", "board1.webp", "board2.webp", "board3.webp", "board4.webp", "board5.webp"
        ]
    },
    {
        "id": "AIM",
        "Name": "Project Name: Aim Trainer",
        "Type": "Type of project: Python App",
        "Finish": "Finished: March 2026",
        "Desc": "A basic Python aim trainer, using Pygame! Pygame's drawing systems meant taking unique approaches to getting everything on-screen to update properly, essentially erasing everything on-screen every frame and then drawing it again if it were to be updated. Complete with a streak score and health system!",
        "ImagesLocation": "SmallProjects/Aim/",
        "Gallery": [
            "aim.webm"
        ]
    },
    {
        "id": "CAR",
        "Name": "Project Name: Car Controller",
        "Type": "Type of project: C# Unity Project",
        "Finish": "Finished: Ongoing!",
        "Desc": "A somewhat arcade-y car controller built using C#. This is an entirely physics approach, with the controller making heavy use of raycasters to calculate the forces required for suspension, grip, acceleration and braking. A very challenging project, but personally very rewarding when it works properly!",
        "ImagesLocation": "SmallProjects/Car/",
        "Gallery": [
            "car.webm"
        ]
    },
]

export var aboutWindowsOBJs = [
    // {
    //     "Name": "abHome",
    //     "Open": "home"
    // },
    {
        "Name": "introBar",
        "Open": "introduction"
    },
    {
        "Name": "sk-exBar",
        "Open": "skills-experience"
    },
    {
        "Name": "fFBar",
        "Open": "funFacts"
    }
]

export var funFacts = [
    {
        "id": "fact1",
        "line1": "The longest I've ever stayed awake is 25 hours.",
        "line2": "It was for a programming assignment at Uni..."
    },
    {
        "id": "fact2",
        "line1": "My highest hour-count on any game is 1130.",
        "line2": "It's on Splatoon 2, unfortunately."
    },
    {
        "id": "fact3",
        "line1": "My favourite football team is Liverpool.",
        "line2": "20 Times! #YNWA"
    },
]

export var contactLinkOBJs = [
    {
        "Name": "LI",
        "Open": function () {
            console.log("Opening LinkedIn");
            window.open("https://www.linkedin.com/in/isaac-james-932553297/", '_blank').focus();
        }
    },
    {
        "Name": "GT",
        "Open": function () {
            console.log("Opening Github");
            window.open("https://github.com/ijames458", '_blank').focus();
        }
    },
    {
        "Name": "EM",
        "Open": function () {
            console.log("Opening Email");
            window.open("mailto:isaacjames4580@gmail.com?Subject=Hello%20Isaac").focus();
        }
    },
    {
        "Name": "BS",
        "Open": function () {
            console.log("Opening Bluesky");
            window.open("https://bsky.app/profile/squidcicle12.bsky.social", '_blank').focus();
        }
    }
]