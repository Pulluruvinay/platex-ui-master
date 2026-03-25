import * as THREE from "three";
// import { DragControls } from "DragControls";

export default function SmartPlateViewer() {
  let text;
  let color = 0x000000;
  let imagePath;
  let fontPath;
  let width;
  let height;

  let savedPositionData;

  let camera, scene, renderer;

  let cameraPosition = [0, 0, 100];
  let cameraTarget;

  //let textMesh;
  let boxMesh;

  let targetRotation = 0; // Current rotation value

  let targetRotationOnPointerDown = 0;
  let pointerXOnPointerDown = 0; // mouse position on pointer down
  let windowHalfX;

  let raycaster = new THREE.Raycaster();
  let point = new THREE.Vector2();

  let useDrag = true;

  function start(params) {
    if (params !== null) {
      text = params.text || "HU17 GHS";
      imagePath = params.imagePath;
      fontPath = params.fontPath;
      width = params.imageWidth;
      height = params.imageHeight;
    }

    init();
    animate();
  }

  function startWithPosition(params) {
    useDrag = false;

    if (params !== null) {
      text = params.text;
      imagePath = params.imageInfo.path;
      fontPath = params.fontPath;
      width = params.imageInfo.width;
      height = params.imageInfo.height;
      color = params.textInfo.color;

      savedPositionData = params;
    }

    init();

    animate();
  }

  function init() {
    const container = document.getElementById("smart-plate-viewer-container");
    windowHalfX = width / 2;

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    //camera = new THREE.PerspectiveCamera(45, width / height, 100, 1500);
    camera = new THREE.OrthographicCamera(
      width / -2,
      width / 2,
      height / 2,
      height / -2,
      0.1,
      1500
    );

    camera.position.set(...cameraPosition);

    cameraTarget = new THREE.Vector3(0, 0, 0);
    camera.lookAt(cameraTarget);

    scene = new THREE.Scene();

    // const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    // scene.add(ambientLight);

    const textureBackground = new THREE.TextureLoader().load(imagePath);

    scene.background = textureBackground; //new THREE.Color("red");

    const materialText = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
    });

    boxMesh = new THREE.Mesh(new THREE.BufferGeometry(), materialText);
    scene.add(boxMesh);

    loadFont();

    // EVENTS
    container.style.touchAction = "none";
    container.addEventListener("pointerdown", onPointerDown);
  }

  function loadFont() {
    const loader = new THREE.FontLoader();
    loader.load(fontPath, function (font) {
      createText(font);
    });
  }

  function createText(font) {
    // TEXT

    const geometryText = new THREE.TextGeometry(text, {
      font: font,
      size: 24,
      height: 0,
      curveSegments: 24,
      //bevelEnabled: true,
      // bevelThickness: 10,
      // bevelSize: 8,
      // bevelOffset: 0,
      // bevelSegments: 5
    });
    // const materialText = new THREE.MeshBasicMaterial({color: new THREE.Color(color)});
    // textMesh = new THREE.Mesh(geometryText, /*materials*/ materialText);

    geometryText.computeBoundingBox();
    //console.log(geometryText.boundingBox);
    geometryText.center();
    boxMesh.geometry.dispose();
    boxMesh.geometry = geometryText;
    // var box = new THREE.BoxHelper(boxMesh, 0xff0000);
    // scene.add(box);
    //scene.add(textMesh);

    // if (useDrag)
    //   new DragControls([boxMesh], camera, renderer.domElement).addEventListener(
    //     "drag",
    //     render
    //   );

    if (typeof savedPositionData !== "undefined") {
      boxMesh.position.set(
        parseFloat(savedPositionData.textInfo.position.x),
        parseFloat(savedPositionData.textInfo.position.y),
        parseFloat(savedPositionData.textInfo.position.z)
      );

      boxMesh.scale.set(
        parseFloat(savedPositionData.textInfo.scale.x),
        parseFloat(savedPositionData.textInfo.scale.y),
        parseFloat(savedPositionData.textInfo.scale.z)
      );

      boxMesh.rotation.x = parseFloat(savedPositionData.textInfo.rotation._x);
      boxMesh.rotation.y = parseFloat(savedPositionData.textInfo.rotation._y);
      boxMesh.rotation.z = parseFloat(savedPositionData.textInfo.rotation._z);
    }
    render();
  }

  function render() {
    renderer.clear();
    renderer.render(scene, camera);
  }

  function animate() {
    requestAnimationFrame(animate);
    render();
  }

  function onPointerDown(event) {
    if (!useDrag) return;
    if (event.isPrimary === false) return;
    event.preventDefault();

    if (checkPointerInText(event) === false) {
      pointerXOnPointerDown = event.clientX - windowHalfX; // mouse position on pointer down
      targetRotationOnPointerDown = targetRotation;

      document.addEventListener("pointermove", onPointerMove);
      document.addEventListener("pointerup", onPointerUp);
    } else {
      document.addEventListener("pointermove", onDrag);
      document.addEventListener("pointerup", onPointerUp);
    }
  }

  function checkPointerInText(event) {
    return true; // rotation on mose move disabled

    point.x = (event.clientX / renderer.domElement.clientWidth) * 2 - 1;
    point.y = -(event.clientY / renderer.domElement.clientHeight) * 2 + 1;

    raycaster.setFromCamera(point, camera);
    var intersects = raycaster.intersectObjects([boxMesh], true);

    return intersects.length > 0 ? true : false;
  }

  function onPointerMove(event) {
    if (event.isPrimary === false) return;

    let pointerX = event.clientX - windowHalfX; // mouse position on mouse move
    targetRotation =
      targetRotationOnPointerDown + (pointerX - pointerXOnPointerDown) * 0.005;
  }

  function onDrag(event) {
    const eventOnPointerUp = new CustomEvent("PutTextOverImage3DDrag", {
      //bubbles: true,
      detail: boxMesh.position.toArray(),
    });

    this.dispatchEvent(eventOnPointerUp);
  }

  function onPointerUp() {
    if (event.isPrimary === false) return;

    document.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("pointerup", onPointerUp);
  }

  let getImage = function () {
    // open in new window like this
    var w = window.open("", "");
    w.document.title = "Screenshot";
    //w.document.body.style.backgroundColor = "red";
    var img = new Image();
    // Without 'preserveDrawingBuffer' set to true, we must render now
    renderer.render(scene, camera);
    img.src = renderer.domElement.toDataURL();
    w.document.body.appendChild(img);

    /*
            // download file like this.
            //
            var a = document.createElement('a');
            // Without 'preserveDrawingBuffer' set to true, we must render now
            renderer.render(scene, camera);
            a.href = renderer.domElement.toDataURL().replace("image/png", "image/octet-stream");
            a.download = 'canvas.png'
            a.click();
        */

    /*
            // New version of file download using toBlob.
            // toBlob should be faster than toDataUrl.
            // But maybe not because also calling createOjectURL.
            //
            renderer.render(scene, camera);
            renderer.domElement.toBlob(function(blob){
            	var a = document.createElement('a');
              var url = URL.createObjectURL(blob);
              a.href = url;
              a.download = 'canvas.png';
              a.click();
            }, 'image/png', 1.0);
        */
  };

  function setCameraPosition(index, val) {
    cameraPosition[index] = val;
    camera.position.set(...cameraPosition);

    switch (index) {
      case 0:
        cameraTarget.setX(val);
        break;
      case 1:
        cameraTarget.setY(val);
        break;
      case 2:
        cameraTarget.setZ(val);
        break;
    }
    render();
  }

  function setTextPosition(index, val) {
    switch (index) {
      case 0:
        boxMesh.position.setX(val);
        break;
      case 1:
        boxMesh.position.setY(val);
        break;
      case 2:
        boxMesh.position.setZ(val);
        break;
    }

    render();
    return boxMesh.position.toArray();
  }

  function incrementTextPosition(index, add) {
    let posVector3 = new THREE.Vector3();
    boxMesh.getWorldPosition(posVector3);

    add = parseFloat(add);

    switch (index) {
      case 0:
        add += posVector3.x;
        break;
      case 1:
        add += posVector3.y;
        break;
      case 2:
        add += posVector3.z;
        break;
    }

    return setTextPosition(index, add);
  }

  function setTextSize(val) {
    let setVal = boxMesh.scale.x + val / 100;
    boxMesh.scale.set(setVal, setVal, 0);
    render();
  }

  function changeText(val) {}

  function tiltText(index, val) {
    let rad = THREE.Math.degToRad(val);

    switch (index) {
      case 0:
        boxMesh.rotateX(rad);
        break;
      case 1:
        boxMesh.rotateY(rad);
        break;
      case 2:
        boxMesh.rotateZ(rad);
        break;
    }

    render();
  }

  function scaleText(val) {
    boxMesh.scale.set(val, val, val);
  }

  function setTextColor(val) {
    boxMesh.material.color.setStyle(val);
  }

  function getTextJson() {
    // console.log('boxMesh.quaternion');
    // console.log(boxMesh.quaternion);
    //
    // console.log('boxMesh.matrix');
    // console.log(boxMesh.matrix);
    // console.log('boxMesh.matrixWorld');
    // console.log(boxMesh.matrixWorld);

    let oTextInfo = {
      imageInfo: { path: imagePath, width, height },
      textInfo: {
        color: "#" + boxMesh.material.color.getHexString(),
        position: boxMesh.position,
        scale: boxMesh.scale,
        rotation: boxMesh.rotation,
      },
    };

    //console.log(oTextInfo);

    return JSON.stringify(oTextInfo);
  }

  return {
    //setCameraPosition,
    //incrementCameraPosition,
    incrementTextPosition,
    getImage,
    setTextPosition,
    start,
    setTextSize,
    tiltText,
    setTextColor,
    //setText,
    getTextJson,
    startWithPosition,
    changeText,
  };
}
