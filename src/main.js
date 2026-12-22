import { GLTFLoader, OrbitControls, RectAreaLightHelper } from 'three/examples/jsm/Addons.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TTFLoader } from 'three/addons/loaders/TTFLoader.js';
import './style.css'
import * as THREE from 'three'
import { Tween, Group } from '@tweenjs/tween.js'
import { ToTarget, currentlyAnim, TextGrow } from './tweenanimations';
import { projectOBJs, smallProjectOBJs, projectLinkOBJs, propertySelectors, aboutWindowsOBJs, funFacts, contactLinkOBJs, windowRatios, navButtonOBJs } from './objectarrays';
import { element } from 'three/tsl';

//#region ThreeJS Setup
const scene = new THREE.Scene();

// //Lock Screen to landscape
// ScreenOrientation.lock("landscape");

//Renderer setup
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#mainScene"),
  antialias: true
});
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement)


//Camera setup
const camera = new THREE.PerspectiveCamera(20, window.innerWidth / window.innerHeight, 0.1, 1000);
export const startingPos = new THREE.Vector3(0.2, 6, 16);
export const startingRot = new THREE.Vector3(0, 0, 0);

//Position and rotation setup for camera view changes
export const monitorView = new THREE.Vector3(0.05, 5.4, 5);

export const laptopView = new THREE.Vector3(-0.03, 4.6, 1.7);
export const laptopRotation = new THREE.Vector3(0, 35.01 * (Math.PI / 180), 0.08 * (Math.PI / 180));

export const phoneView = new THREE.Vector3(3.3, 7.5, 0.23);
export const phoneRotation = new THREE.Vector3(-79.8 * (Math.PI / 180), 0, -16.6 * (Math.PI / 180))

//debug starting position changes
camera.position.set(startingPos.x, startingPos.y, startingPos.z);
camera.rotation.set(startingRot.x, startingRot.y, startingRot.z);

var animDuration = 2000;

// camera.position.set(monitorView.x, monitorView.y, monitorView.z);
// camera.rotation.set(startingRot.x, startingRot.y, startingRot.z);

// camera.position.set(laptopView.x, laptopView.y, laptopView.z);
// camera.rotation.set(laptopRotation.x, laptopRotation.y, laptopRotation.z);

// camera.position.set(phoneView.x, phoneView.y, phoneView.z);
// camera.rotation.set(phoneRotation.x, phoneRotation.y, phoneRotation.z);


// const controls = new OrbitControls(camera, renderer.domElement);
// controls.enableDamping = false;
// controls.enablePan = false;
// controls.minDistance = 5;
// controls.maxDistance = 50;
// controls.minPolarAngle = 0.5;
// controls.maxPolarAngle = 1.5;
// controls.autoRotate = false;
// controls.target = new THREE.Vector3(0, 6, 0)
// controls.update();

//Load Model into scene
const loader = new GLTFLoader().setPath('./DeskModel/')
loader.load('portfolio2.gltf', (gltf) => { //Callback function (active when other one finishes)
  const mesh = gltf.scene;
  mesh.position.set(0, 4.2, 0);
  mesh.rotateY(-Math.PI / 2);
  mesh.traverse((child) => {
    child.castShadow = true;
    child.receiveShadow = true;
  })
  scene.add(mesh);
  console.log('model initialised');
  UpdateLoadingScreen();
});

//Create ground plane as a point of reference
const groundPlane = new THREE.PlaneGeometry(20, 20, 32, 32);
groundPlane.rotateX(-Math.PI / 2);
const groundMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, wireframe: true })
const groundMesh = new THREE.Mesh(groundPlane, groundMaterial);
scene.add(groundMesh);

//Ambient light
const ambLight = new THREE.AmbientLight(0x23227A, 10);
scene.add(ambLight);

//Window light
const dirLight = new THREE.DirectionalLight(0xe39520, 0.1);
dirLight.position.set(2, 4, 4);
dirLight.target.position.set(0, 3, 0);
scene.add(dirLight);

// const dirLighthelper = new THREE.DirectionalLightHelper(dirLight, 5);
// dirLight.add(dirLighthelper);

//Side Light
const sideLight = new THREE.SpotLight(0x1f31a6, 1500, 70, 2, 0.5);
sideLight.position.set(8, 10, 5);
sideLight.target.position.set(0, 0, 0);
sideLight.castShadow = true;
sideLight.shadow.mapSize.width = 2048;
sideLight.shadow.mapSize.height = 2048;
sideLight.shadow.bias = -0.0004;
scene.add(sideLight);

// const sLightHelper = new THREE.SpotLightHelper(sideLight, 0xffffff);
// sideLight.add(sLightHelper);


//Front light
const frontLight = new THREE.SpotLight(0x996615, 100, 100, 2, 0.5);
frontLight.position.set(0, 6, 6);
frontLight.target.position.set(0, 0, 0);
frontLight.castShadow = true;
frontLight.shadow.mapSize.width = 2048;
frontLight.shadow.mapSize.height = 2048;
frontLight.shadow.bias = -0.0004;
scene.add(frontLight);

// const fLightHelper = new THREE.SpotLightHelper(frontLight, 0xffffff);
// frontLight.add(fLightHelper);


//Monitor Backlight
const monitorLight = new THREE.RectAreaLight(0xffdb87, 10, 3.65, 1.8);
monitorLight.position.set(0.03, 5.4, -2.5);
monitorLight.rotateX(Math.PI)
scene.add(monitorLight);

const monHelper = new RectAreaLightHelper(monitorLight, 0xffffff);
monitorLight.add(monHelper);

//Laptop backlight
const laptopLight = new THREE.RectAreaLight(0x2128b5, 10, 1.62, 0.83);
laptopLight.position.set(-2.66, 4.53, -2.01);
laptopLight.rotateX(Math.PI)
laptopLight.rotateY(-36.2 * (Math.PI / 180))
scene.add(laptopLight);

const lapHelper = new RectAreaLightHelper(laptopLight, 0xffffff);
laptopLight.add(lapHelper);


//Phone backlight
const phoneLight = new THREE.RectAreaLight(0xffdb87, 10, 0.277, 0.53);
phoneLight.position.set(3.2925, 4.054, -0.356);
phoneLight.rotateX(Math.PI / 2);
phoneLight.rotateZ(16.3 * (Math.PI / 180))
scene.add(phoneLight);

const phoneHelper = new RectAreaLightHelper(phoneLight, 0xffffff);
phoneLight.add(phoneHelper);


//Navigation button setup
//Loading fonts for text
const textLoader = new FontLoader();
const font = await textLoader.loadAsync('./fonts/droid_sans_regular.typeface.json');

//Monitor Button
const projectText = new THREE.Mesh(
  new TextGeometry('Projects', {
    size: 0.17,
    font: font,
    depth: 0
  }),
  new THREE.MeshBasicMaterial({ color: 0xababab })
);
scene.add(projectText);

const monitorButton = new THREE.Mesh(
  new THREE.BoxGeometry(2.55, 1.4, 0),
  new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.FrontSide, wireframe: true, transparent: true, opacity: 0 })
);
monitorButton.name = "monNav";
monitorButton.attach(projectText);

// Default Text Position
projectText.position.set(-0.42, -0.05, 0);

monitorButton.position.set(navButtonOBJs[0].DefaultPos.x, navButtonOBJs[0].DefaultPos.y, navButtonOBJs[0].DefaultPos.z,);
monitorButton.rotation.set(0, 0, 0);
monitorButton.scale.set(1, 1, 1);
scene.add(monitorButton);


//Laptop Button
const aboutText = new THREE.Mesh(
  new TextGeometry('About Me', {
    size: 0.17,
    font: font,
    depth: 0
  }),
  new THREE.MeshBasicMaterial({ color: 0xababab })
);
scene.add(aboutText);

const laptopButton = new THREE.Mesh(
  new THREE.BoxGeometry(1.1, 0.7, 0),
  new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.FrontSide, wireframe: true, transparent: true, opacity: 0 })
);

laptopButton.name = "lapNav";
laptopButton.attach(aboutText);

aboutText.position.set(-0.49, -0.07, 0);

laptopButton.position.set(navButtonOBJs[1].DefaultPos.x, navButtonOBJs[1].DefaultPos.y, navButtonOBJs[1].DefaultPos.z,);
laptopButton.rotation.set(0, 0, 0);
laptopButton.scale.set(1, 1, 1);
scene.add(laptopButton);


//Phone Button
const contactText = new THREE.Mesh(
  new TextGeometry('Contact', {
    size: 0.17,
    font: font,
    depth: 0
  }),
  new THREE.MeshBasicMaterial({ color: 0xababab })
);
scene.add(contactText);

const phoneButton = new THREE.Mesh(
  new THREE.BoxGeometry(0.8, 0.5, 0),
  new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.BackSide, wireframe: true, transparent: true, opacity: 0 })
);
phoneButton.name = "phnNav";
phoneButton.attach(contactText);
contactText.position.set(-0.41, -0.075, 0);

phoneButton.position.set(navButtonOBJs[2].DefaultPos.x, navButtonOBJs[2].DefaultPos.y, navButtonOBJs[2].DefaultPos.z,);
phoneButton.rotation.set(0, 0, 0);
phoneButton.scale.set(1, 1, 1);
scene.add(phoneButton);

export const navButtonArray = new Array(monitorButton, laptopButton, phoneButton);

// var isHovering = false;
var prevButton;
window.addEventListener('mousemove', (event) => {
  var raycast = GenerateRayCast(event);
  var buttonHover = raycast.intersectObjects(navButtonArray, false);
  if (buttonHover.length > 0) {
    document.body.style.cursor = "pointer";
    var curButton = buttonHover[0];
    curButton.object.children[0].material.color.setHex(0x3c6080);

    prevButton = curButton;

    // var scaleTarget = new THREE.Vector3(buttonHover[0].object.children[0].scale.x + 0.2, buttonHover[0].object.children[0].scale.y + 0.2, 0);
    // var posTarget = new THREE.Vector3(buttonHover[0].object.children[0].position.x - 0.12, buttonHover[0].object.children[0].position.y, buttonHover[0].object.children[0].position.z);
    // if (!isHovering) {
    //   isHovering = true;
    //   TextGrow(buttonHover[0].object.children[0], posTarget, scaleTarget, 200, animationsGroup);
    // }
  } else {
    document.body.style.cursor = "default";
    if (prevButton) {
      prevButton.object.children[0].material.color.setHex(0xababab);
    }
    // isHovering = false;
  }
})


window.addEventListener('click', (event) => {
  var raycast = GenerateRayCast(event);
  var buttonIntersection = raycast.intersectObjects(navButtonArray, false);
  if (buttonIntersection.length > 0) {
    NavButtonClick(buttonIntersection[0]);
  }
})

function GenerateRayCast(event) {
  var mouseRayCast = new THREE.Raycaster();
  var coordinates = new THREE.Vector2(
    (event.clientX / window.innerWidth) * 2 - 1,
    - (event.clientY / window.innerHeight) * 2 + 1
  );
  mouseRayCast.setFromCamera(coordinates, camera);
  return mouseRayCast;
}

//animations
const animationsGroup = new Group();

//#endregion



//#region Website Functionality
// window.onload = function () {
//   setTimeout(function () {
//     var xhr = new XMLHttpRequest();
//     xhr.open('GET', 'Portfolio2-Live/src/main.js');
//     xhr.send('');
//     xhr = new XMLHttpRequest();
//     xhr.open('GET', 'Portfolio2-Live/src/style.css');
//     xhr.send('');
//   }, 1000)
// }


//preload gallery images
for (var i = 0; i < projectOBJs.length; i++) {
  for (var k = 0; k < projectOBJs[i].Gallery.length; k++) {

  }
}


// const imageCache = new Map();

// //image preloader
// function preloadImage(url) {
//   const promise = new Promise((resolve, reject) => {
//     let img = new Image();

//     img.onload = async () => {
//       try {
//         if (img.decode) {
//           await img.decode();
//         }
//         resolve(url);
//       } catch (err) {
//         reject(err);
//       }
//     };

//     img.onerror = (err) => {
//       reject(err);
//     };

//     img.src = url;
//   });

//   imageCache.set(url, promise)
//   return promise;
// }

//Loading screen management
var loadingScreen = document.getElementById("loadingScreen");
window.addEventListener('load', (event) => {
  console.log("Page Loaded");
})

function UpdateLoadingScreen() {
  // loadingScreen.style.display = 'none';
  fadeOut(loadingScreen);
}

function fadeOut(element) {
  var opacity = 1;
  console.log(opacity);
  var timer = setInterval(function () {
    if (opacity <= 0.01) {
      clearInterval(timer);
      element.style.display = 'none';
    }
    element.style.opacity = opacity;
    // element.style.filter = 'alpha(opacity=' + opacity * 100 + ")";
    opacity -= opacity * 0.1;
  }, 20);
}


//Array of each window wrapper to be resized when resizing the actual website (hopefully everything else just falls into place)
export var contentWindows = document.getElementsByClassName("contentWrapper");

//Adding click events to all buttons
//Button to go back to the default view
export var backButton = document.getElementById("backNav");
backButton.addEventListener('click', ResetNavButtons);

//Button to remove all content from monitor
var monitorHome = document.getElementById("pHome");
monitorHome.addEventListener('click', HideMonContent);

//Buttons that bring up the modal image screen
var modalImages = document.getElementsByClassName("modal");
for (var i = 0; i < modalImages.length; i++) {
  modalImages[i].addEventListener('click', OpenModalMedia);
}

//Buttons to open either the studio or play project links
var projectLinkButtons = document.getElementsByClassName("sPBItem");
for (var i = 0; i < projectLinkButtons.length; i++) {
  projectLinkButtons[i].addEventListener('click', OpenProjLink);
}

//Buttons that will bring up project info
var projectBarButtons = document.getElementsByClassName("project");
for (var i = 0; i < projectBarButtons.length; i++) {
  projectBarButtons[i].addEventListener('click', OpenProject);
}

//Button that brings up the small project finder window
var smallProjectBarButton = document.getElementById("smallProjBar");
smallProjectBarButton.addEventListener('click', OpenSmallProjectFinder);

//Buttons that will bring up small project info
var smallProjectButtons = document.getElementsByClassName("smallProjectContainer");
for (var i = 0; i < smallProjectButtons.length; i++) {
  smallProjectButtons[i].addEventListener('click', OpenSmallProject);
}

var sProjectPropertySelectors = document.getElementsByClassName("sPropertyOption");
for (var i = 0; i < sProjectPropertySelectors.length; i++) {
  sProjectPropertySelectors[i].addEventListener('click', SwitchProperties);
}

//Mouse listeners to allow for horizontal drag scrolling of small project gallery
// var scrollParent = document.getElementById("sProjGallery");
// var scrollGallery = document.getElementById("spgWrapper");
// scrollParent.addEventListener("mousemove", RunDrag);
// scrollParent.addEventListener("mousedown", DragStart);
// scrollParent.addEventListener("mouseup", DragStop);
// scrollParent.addEventListener("mouseleave", DragStop);

//buttons to close monitor windows 
var monWinCloseButtons = document.getElementsByClassName("mWindowClose");
for (var i = 0; i < monWinCloseButtons.length; i++) {
  monWinCloseButtons[i].addEventListener('click', HideMonContent);
}

//Buttons that bring up info about self
var aboutButtons = document.getElementsByClassName("abBarElement");
for (var i = 0; i < aboutButtons.length; i++) {
  aboutButtons[i].addEventListener('click', OpenAbout);
}

//Button to open CV
var cVButton = document.getElementById("cVBar");
cVButton.addEventListener('click', OpenCV);

//Button to open Devlog Channel
var yTButton = document.getElementById("yTBar");
yTButton.addEventListener('click', OpenYT);

//Button to open original portfolio site
var ptFButton = document.getElementById("ptFBar");
ptFButton.addEventListener('click', OpenPortfolio1);

//Buttons that scroll the facts gallery
var fFbuttons = document.getElementsByClassName("fFButton");
for (var i = 0; i < fFbuttons.length; i++) {
  fFbuttons[i].addEventListener('click', ChangeButtonGallery);
}

//Buttons that closes the individual self-info windows
var abWindowCloseButtons = document.getElementsByClassName("lWindowClose");
for (var i = 0; i < abWindowCloseButtons.length; i++) {
  abWindowCloseButtons[i].addEventListener('click', CloseAbout);
}

//Buttons that send user to contact links
var phoneButtons = document.getElementsByClassName("contactApp");
for (var i = 0; i < phoneButtons.length; i++) {
  phoneButtons[i].addEventListener('click', OpenLink);
}

//Get all elements of project HTML structure 
var windowName = document.getElementById("projWindowName");
var projDisplay = document.getElementById("projectDisplay");
var smallProjFinder = document.getElementById("smallProjectFinder");
var smallProjDisplay = document.getElementById("smallProjectProperties");
var modalContentWindow = document.getElementById("modalContentWindow");
var projHeadlines = document.getElementById("projHeadlines");
var projName = document.getElementById("pName");
var projRelease = document.getElementById("release");
var projDetails = document.getElementById("projDetails");
var projAbout = document.getElementById("descText");
var projAcc = document.getElementById("accText");
var projRole = document.getElementById("roleText");
var projGallery = document.getElementById("projGallery");
var galleryElements = document.getElementsByClassName("monGalleryElement");
var noImagesText = document.getElementById("noImagesText");
function OpenProject() {
  projDisplay.style.visibility = "visible";
  projDisplay.style.zIndex = 10;
  smallProjFinder.style.zIndex = 9;
  smallProjDisplay.style.zIndex = 9;
  modalContentWindow.style.zIndex = 9;

  for (i = 0; i < projectBarButtons.length; i++) {
    if (this.id == projectOBJs[i].id) {
      LoadProjectDetails(projectOBJs[i]);
      LoadProjectGallery(projectOBJs[i]);

      // console.log(projectLinkButtons);
      for (var k = 0; k < projectLinkButtons.length; k++) {
        if (projectLinkButtons[k].id == "studio") {
          if (projectOBJs[i].Developers == "") {
            projectLinkButtons[k].style.visibility = "collapse";
          } else {
            projectLinkButtons[k].style.visibility = "inherit";
            projectLinkButtons[k].setAttribute("href", projectOBJs[i].Developers);

            var curImageURL = "./Images/SiteNav/" + projectOBJs[i].StudioLogo;
            projectLinkButtons[k].style.backgroundImage = "url(./Images/SiteNav/" + projectOBJs[i].StudioLogo;
            projectLinkButtons[k].style.backgroundColor = projectOBJs[i].StudioBackground;
          }
        } else {
          if (projectOBJs[i].Link == "") {
            projectLinkButtons[k].style.visibility = "collapse";
          } else {
            projectLinkButtons[k].style.visibility = "inherit";
            projectLinkButtons[k].setAttribute("href", projectOBJs[i].Link);
          }
        }
      }
    }
  }
}

function LoadProjectDetails(curProject) {
  windowName.innerText = curProject.id + ".txt";

  projName.innerText = curProject.Name;
  projRelease.innerText = curProject.Release;

  projHeadlines.style.background = curProject.ProjectBackImg;
  projHeadlines.style.backgroundPosition = "90% 50%";
  projHeadlines.style.backgroundSize = "140%";
  projHeadlines.style.color = curProject.TextCol;


  projDetails.style.backgroundColor = curProject.BackgroundCol;
  projDetails.style.color = curProject.TextCol;
  projGallery.style.backgroundColor = curProject.BackgroundCol;
  projGallery.style.color = curProject.TextCol;

  projAbout.innerText = curProject.About;
  projAcc.innerText = curProject.Accolades;
  projRole.innerText = curProject.RoleAct;
}

function LoadProjectGallery(curProject) {
  var mGalleryElements = document.getElementsByClassName("monGalleryElement");
  var noImagesText = document.getElementById("noImagesText");
  var curGallery = curProject.Gallery;
  var collapsedElements = 0;

  // const imageURLS = curGallery.map(image => {
  //   if (image == "") {
  //     return "";
  //   }
  //   return "./Images/" + curProject.ImagesLocation + image;
  // });

  // const preloadResults = await Promise.allSettled(
  //   imageURLS.map(url => {
  //     if (url == "") {
  //       return Promise.resolve("");
  //     } else {
  //       return preloadImage(url);
  //     }
  //   })
  // );

  for (var i = 0; i < curGallery.length; i++) {
    mGalleryElements[i].style.backgroundImage = "";
    if (curGallery[i] == "") {
      mGalleryElements[i].style.visibility = "collapse";
      collapsedElements++;
      if (collapsedElements == curGallery.length) {
        noImagesText.style.visibility = "inherit";
      }
    } else {
      var curImageURL = "url(./Images/" + curProject.ImagesLocation + curGallery[i] + ")";
      mGalleryElements[i].style.backgroundImage = curImageURL;
      mGalleryElements[i].style.visibility = "inherit";
      noImagesText.style.visibility = "collapse";
    }
  }
}

// async function loadImages(imagesToLoad) {
//   const preloadResults = await Promise.allSettled(
//     imagesToLoad.map(url => {
//       if (url == "") {
//         return Promise.resolve("");
//       } else {
//         return preloadImage(url);
//       }
//     })
//   );
//   return preloadResults
// }

function OpenProjLink() {
  for (i = 0; i < projectLinkButtons.length; i++) {
    if (this.id == projectLinkOBJs[i].id) {
      projectLinkOBJs[i].Open(projectLinkButtons[i].getAttribute('href'));
      break;
    }
  }
}

function OpenSmallProjectFinder() {
  smallProjFinder.style.visibility = "visible";
  projDisplay.style.zIndex = 9;
  smallProjFinder.style.zIndex = 10;
  smallProjDisplay.style.zIndex = 9;
  modalContentWindow.style.zIndex = 9;
}

var sGalleryElements = document.getElementsByClassName("sGalleryElement");
var sGalleryVideo = document.getElementById("sGalleryVideo");
function OpenSmallProject() {
  smallProjDisplay.style.visibility = "visible";
  projDisplay.style.zIndex = 9;
  smallProjFinder.style.zIndex = 9;
  smallProjDisplay.style.zIndex = 10;
  modalContentWindow.style.zIndex = 9;

  var sProjName = document.getElementById("sProjName");
  var sProjType = document.getElementById("sProjType");
  var sProjFinish = document.getElementById("sProjFinish")
  var sProjDesc = document.getElementById("sProjDesc");

  var tempArray = [];

  for (i = 0; i < sGalleryElements.length; i++) {
    tempArray[i] = sGalleryElements[i]
  }

  tempArray.forEach(element => {
    element.style.backgroundImage = ""
    element.style.visibility = "hidden"
  });

  console.log(tempArray);

  sGalleryVideo.setAttribute("src", "");

  for (i = 0; i < smallProjectButtons.length; i++) {
    if (this.id == smallProjectOBJs[i].id) {
      sProjName.innerText = smallProjectOBJs[i].Name;
      sProjType.innerText = smallProjectOBJs[i].Type;
      sProjFinish.innerText = smallProjectOBJs[i].Finish;
      sProjDesc.innerText = smallProjectOBJs[i].Desc;

      LoadSmallProjectGallery(smallProjectOBJs[i])
      break;
    }
  }
}

function LoadSmallProjectGallery(curSmallProject) {
  var curGallery = curSmallProject.Gallery

  // const imageURLS = curGallery.map(image => {
  //   if (image == "" || image.substring(image.length - 4) == "webm") {
  //     return "";
  //   }
  //   return "./Images/" + curSmallProject.ImagesLocation + image;
  // });

  // const preloadResults = await Promise.allSettled(
  //   imageURLS.map(url => {
  //     if (url == "") {
  //       return Promise.resolve("");
  //     } else {
  //       return preloadImage(url);
  //     }
  //   })
  // );
  for (var i = 0; i < curGallery.length; i++) {
    var string = curGallery[i];
    if (string == "") {
      sGalleryElements[i].style.visibility = "collapse"
    } else if (string.substring(string.length - 4) == "webm") {
      sGalleryElements[i].style.backgroundImage = "";
      sGalleryVideo.setAttribute("src", "./Videos/" + curGallery[i]);
      sGalleryElements[i].style.visibility = "inherit"
    } else {
      var curImageURL = "url(./Images/" + curSmallProject.ImagesLocation + curGallery[i] + ")"
      sGalleryElements[i].style.backgroundImage = curImageURL;
      sGalleryElements[i].style.visibility = "inherit"
    }
  }
}

var curModalImage = document.getElementById("modalContent");
var modalVideoDisplay = document.getElementById("modalVideo");
function OpenModalMedia() {
  if (!this.firstElementChild || this.firstElementChild.getAttribute("src") == "") {
    modalVideoDisplay.setAttribute("src", "");
    curModalImage.style.backgroundImage = this.style.backgroundImage;
  } else {
    console.log(this.firstElementChild.src);
    curModalImage.style.backgroundImage = "";
    modalVideoDisplay.setAttribute("src", this.firstElementChild.getAttribute("src"));
  }
  modalContentWindow.style.visibility = "visible ";
  projDisplay.style.zIndex = 9;
  smallProjFinder.style.zIndex = 9;
  smallProjDisplay.style.zIndex = 9;
  modalContentWindow.style.zIndex = 10;
}

function OpenAbout() {
  var curButton;
  for (i = 0; i < aboutButtons.length - 2; i++) {
    curButton = aboutWindowsOBJs[i].Open;
    var curWindow = document.getElementById(curButton);
    curWindow.style.zIndex = 9;
    if (this.id == aboutWindowsOBJs[i].Name) {
      curWindow.style.visibility = "visible";
      curWindow.style.zIndex = 10;
    }
  }
}

function OpenCV() {
  window.open("./CV2S.pdf", "_blank").focus();
}

function OpenYT() {
  window.open("https://www.youtube.com/@SquidDoesDev4580", "_blank").focus();
}

function OpenPortfolio1() {
  window.open("https://ijames458.github.io/", "_blank").focus();
}

function CloseAbout() {
  for (i = 0; i < abWindowCloseButtons.length; i++) {
    var curWindow = document.getElementById(this.id).parentElement.parentElement;
    curWindow.style.visibility = "hidden";
  }
}

function OpenLink() {
  console.log(this.id);
  for (i = 0; i < phoneButtons.length; i++) {
    if (this.id == contactLinkOBJs[i].Name) {
      console.log("found matching contact option");
      contactLinkOBJs[i].Open();
      break;
    }
  }
}

function HideMonContent() {
  if (this.id == "pHome") {
    projDisplay.style.visibility = "hidden";
    smallProjDisplay.style.visibility = "hidden";
    smallProjFinder.style.visibility = "hidden";
  } else {
    for (i = 0; i < monWinCloseButtons.length; i++) {
      var curWindow = this.parentElement.parentElement;
      curWindow.style.visibility = "hidden";
    }
  }
}

var sPropertyInfos = document.getElementById("sPropertiesInfos");
var curScrollMultiplier;
function SwitchProperties() {
  for (i = 0; i < sProjectPropertySelectors.length; i++) {
    if (this.id == propertySelectors[i].id) {
      this.classList.add("curPropertySection");
      sPropertyInfos.scrollLeft += (sPropertyInfos.offsetWidth * propertySelectors[i].scrollValue);
      curScrollMultiplier = propertySelectors[i].scrollValue;
    } else {
      document.getElementById(propertySelectors[i].id).classList.remove("curPropertySection");
    }
  }
}


// var mouseClicked = false;
// var mouseStartPos = 0;
// var scrollProgress = 0;
// var curScrollValue = 0;
// function DragStart(event) {
//   console.log("mousepressed");
//   scrollGallery.style.cursor = "grabbing";
//   mouseClicked = true;
//   mouseStartPos = event.pageX - scrollParent.offsetLeft;
//   scrollProgress = scrollParent.scrollLeft;
//   curScrollValue = 0;
// }

// function DragStop() {
//   mouseClicked = false;
//   scrollGallery.style.cursor = "pointer";
// }


// function RunDrag(event) {
//   if (!mouseClicked) {
//     return;
//   }
//   event.preventDefault();
//   var curX = event.pageX - scrollParent.offsetLeft;
//   curScrollValue = (curX - mouseStartPos) * 2; //Adjusting the scroll speed
//   scrollParent.scrollLeft = scrollProgress - curScrollValue
//   console.log(curScrollValue);
// }


var galleryText = document.getElementsByClassName("fFText");
var galleryIndicators = document.getElementsByClassName("progressIndicator");

var galleryCount = 0;
galleryText[0].innerText = funFacts[galleryCount].line1;
galleryText[1].innerText = funFacts[galleryCount].line2;
galleryIndicators[galleryCount].classList.add("pIActive");

function ChangeButtonGallery() {
  if (this.id == "fFBack") {
    if (galleryCount != 0) {
      galleryIndicators[galleryCount].classList.remove("pIActive");
      galleryCount -= 1;
    }
  } else if (galleryCount != funFacts.length - 1) {
    galleryIndicators[galleryCount].classList.remove("pIActive");
    galleryCount += 1;
  }

  galleryText[0].innerText = funFacts[galleryCount].line1;
  galleryText[1].innerText = funFacts[galleryCount].line2;
  galleryIndicators[galleryCount].classList.add("pIActive");
}


//Get individual HTML elements for turning off and on depending on where the camera is
var monitorHTML = document.getElementById("monitorDisplay");
var laptopHTML = document.getElementById("laptopDisplay");
var phoneHTML = document.getElementById("phoneDisplay");

function NavButtonClick(curButton) {
  var activeButtons = new Array();
  var curButtonOBJ;
  if (!currentlyAnim) {
    for (i = 0; i < navButtonArray.length; i++) {
      if (curButton.object.name != navButtonOBJs[i].id) {
        activeButtons.push(navButtonArray[i]);
      } else {
        curButtonOBJ = navButtonOBJs[i];
        curButton.object.layers.set(10);
        curButton.object.children[0].layers.set(10);
      }
    }
    backButton.style.visibility = "visible";
    ChangeActiveButtons(curButton.object.name, activeButtons);
    curButtonOBJ.MoveTo(camera, animationsGroup, animDuration, monitorHTML, laptopHTML, phoneHTML, activeButtons);
    animDuration = 1000;
  }
}
//TODO: Make more efficient (This would get me fired from anywhere but at least it works)
function ChangeActiveButtons(clickedButton, activeButtonArray) {
  console.log(clickedButton.substring(0, 3));

  for (i = 0; i < activeButtonArray.length; i++) {
    var activeButtonPrefix = activeButtonArray[i].name.substring(0, 3);
    for (var k = 0; k < navButtonOBJs.length; k++) {
      if (activeButtonPrefix == navButtonOBJs[k].id.substring(0, 3)) {
        if (clickedButton.substring(0, 3) == "mon") {
          activeButtonArray[i].position.set(monitorView.x + navButtonOBJs[k].monPos.x, monitorView.y + navButtonOBJs[k].monPos.y, monitorView.z + navButtonOBJs[k].monPos.z,);
          activeButtonArray[i].rotation.set(startingRot.x + navButtonOBJs[k].monRot.x, startingRot.y + navButtonOBJs[k].monRot.y, startingRot.z + navButtonOBJs[k].monRot.z,);

        } else if (clickedButton.substring(0, 3) == "lap") {
          activeButtonArray[i].position.set(laptopView.x + navButtonOBJs[k].lapPos.x, laptopView.y + navButtonOBJs[k].lapPos.y, laptopView.z + navButtonOBJs[k].lapPos.z,);
          activeButtonArray[i].rotation.set(laptopRotation.x + navButtonOBJs[k].lapRot.x, laptopRotation.y + navButtonOBJs[k].lapRot.y, laptopRotation.z + navButtonOBJs[k].lapRot.z,);
        } else {
          activeButtonArray[i].position.set(phoneView.x + navButtonOBJs[k].phnPos.x, phoneView.y + navButtonOBJs[k].phnPos.y, phoneView.z + navButtonOBJs[k].phnPos.z,);
          activeButtonArray[i].rotation.set(phoneRotation.x + navButtonOBJs[k].phnRot.x, phoneRotation.y + navButtonOBJs[k].phnRot.y, phoneRotation.z + navButtonOBJs[k].phnRot.z,);
        }
        activeButtonArray[i].scale.set(navButtonOBJs[k].activeScl.x, navButtonOBJs[k].activeScl.y, navButtonOBJs[k].activeScl.z);
        activeButtonArray[i].children[0].position.setX(navButtonOBJs[k].activeTextPos);
        activeButtonArray[i].children[0].scale.set(navButtonOBJs[k].activeTextScl.x, navButtonOBJs[k].activeTextScl.y, navButtonOBJs[k].activeTextScl.z);
      }
    }
  }
}

function ResetNavButtons() {
  if (!currentlyAnim) {
    this.style.visibility = "hidden";
    for (i = 0; i < navButtonArray.length; i++) {
      navButtonArray[i].position.set(navButtonOBJs[i].DefaultPos.x, navButtonOBJs[i].DefaultPos.y, navButtonOBJs[i].DefaultPos.z);
      navButtonArray[i].rotation.set(startingRot.x, startingRot.y, startingRot.z);
      navButtonArray[i].scale.set(1, 1, 1);

      navButtonArray[i].children[0].position.setX(navButtonOBJs[i].DefTextXPos);
      navButtonArray[i].children[0].scale.set(1, 1, 1);
    }
    navButtonOBJs[3].MoveTo(camera, animationsGroup, animDuration, monitorHTML, laptopHTML, phoneHTML, navButtonArray);
    animDuration = 2000;
  }
}

//#endregion

//Key testing
document.addEventListener("keydown", OnKeyDown, false);

function OnKeyDown(event) {
  var keyCode = event.which;
  if (!currentlyAnim) {
    if (keyCode == 38) //uarr
    {
      ToTarget(monitorView, startingRot, camera, animationsGroup, 500, monitorHTML);
    } else if (keyCode == 40) //darr
    {
      ToTarget(startingPos, startingRot, camera, animationsGroup, 500, monitorHTML);
    } else if (keyCode == 37) //larr
    {
      ToTarget(laptopView, laptopRotation, camera, animationsGroup, 500, laptopHTML);
    } else if (keyCode == 39) //rarr
    {
      ToTarget(phoneView, phoneRotation, camera, animationsGroup, 500, phoneHTML);
    } else {
      return;
    }
    console.log(keyCode);
  }
}

window.addEventListener("resize", onWindowResize, false);

var defaultDimensions = new THREE.Vector3(1920, 1047);
var startingDimensions = new THREE.Vector3(window.innerWidth, window.innerHeight);

var stWidthChange = defaultDimensions.x - startingDimensions.x;
var stHeightChange = defaultDimensions.y - startingDimensions.y;

for (i = 0; i < contentWindows.length; i++) {
  var curWindowWidth = contentWindows[i].clientWidth;
  var curWindowPos = contentWindows[i].getBoundingClientRect().left;

  curWindowPos -= windowRatios[i].WbPRatio * stWidthChange;
  curWindowPos += windowRatios[i].HbPRatio * stHeightChange;
  curWindowWidth -= windowRatios[i].HbWRatio * stHeightChange;

  contentWindows[i].style.width = curWindowWidth + "px";
  contentWindows[i].style.left = curWindowPos + "px";
  // console.log(curWindowPos);
}


var prevWidth = startingDimensions.x;
var prevHeight = startingDimensions.y;

function onWindowResize() {
  var dimensionChange = new THREE.Vector3(prevWidth - window.innerWidth, prevHeight - window.innerHeight);
  console.log(window.innerHeight);

  for (i = 0; i < contentWindows.length; i++) {
    var curWindowWidth = contentWindows[i].clientWidth;
    var curWindowPos = contentWindows[i].getBoundingClientRect().left;

    curWindowPos -= windowRatios[i].WbPRatio * dimensionChange.x;
    curWindowPos += windowRatios[i].HbPRatio * dimensionChange.y;
    curWindowWidth -= windowRatios[i].HbWRatio * dimensionChange.y;

    contentWindows[i].style.width = curWindowWidth + "px";
    contentWindows[i].style.left = curWindowPos + "px";
    sPropertyInfos.scrollLeft = sPropertyInfos.offsetWidth * curScrollMultiplier;
  }

  // console.log(curButtonHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);

  prevWidth = window.innerWidth;
  prevHeight = window.innerHeight;
  // console.log(window.innerWidth, window.innerHeight);
}

function animate() {
  requestAnimationFrame(animate);
  // controls.update();
  animationsGroup.update();
  renderer.render(scene, camera);
  // console.log(mouseClicked);
}
animate();