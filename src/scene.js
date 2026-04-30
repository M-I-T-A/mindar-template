import { TeapotGeometry } from 'three/examples/jsm/geometries/TeapotGeometry.js';

export function createScene(THREE, mindarThree, renderer, scene, camera) {
  // Canvas
  const canvas = document.querySelector('canvas');

  /**
   * Sizes
   */
  const sizes = {
    width: window.innerWidth,
    height: window.innerHeight,
  };

  camera.fov = 75;
  camera.aspect = sizes.width / sizes.height;

  camera.position.x = 0;
  camera.position.y = 0.71;
  camera.position.z = 4;

  /***************************/
  // Rotation;
  /***************************/
  let rotationAmount = 0.004;

  // User controls for X and Y axis rotation
  let XADD = 0;
  let YADD = 0;

  // Device Orientation
  // event.beta i.e. tilt forward and backwards controls speed of rotation
  window.addEventListener('deviceorientation', (event) => {
    if (event.beta >= 0) {
      rotationAmount = 0.004 + 0.001 * (event.beta / 10);
    } else {
      rotationAmount = 0.004;
    }
  });

  // Touch detect
  let touchX = 0;
  let touchY = 0;
  document.addEventListener(
    'touchstart',
    (event) => {
      touchX = event.targetTouches[0].pageX;
      touchY = event.targetTouches[0].pageY;
    },
    false,
  );

  document.addEventListener(
    'touchmove',
    (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      // X Position
      if (event.targetTouches[0].pageX <= touchX) {
        XADD = ((event.targetTouches[0].pageX - touchX) / 100) * -1.0;
      } else {
        XADD = (touchX - event.targetTouches[0].pageX) / 100;
      }

      touchX = event.targetTouches[0].pageX;

      if (event.targetTouches[0].pageY <= touchY) {
        YADD = ((touchY - event.targetTouches[0].pageY) / 100) * -1.0;
      } else {
        YADD = (event.targetTouches[0].pageY - touchY) / 100;
      }

      touchY = event.targetTouches[0].pageY;
    },
    { capture: false, passive: false },
  );

  document.addEventListener(
    'touchend',
    (event) => {
      XADD = 0;
      touchX = 0;
      YADD = 0;
      touchY = 0;
    },
    false,
  );
  document.addEventListener(
    'touchcancel',
    (event) => {
      XADD = 0;
      touchX = 0;
      YADD = 0;
      touchY = 0;
    },
    false,
  );

  // Create the teapot
  const teapotGeometry = new TeapotGeometry(1.5, 15);
  const teapotMaterial = new THREE.MeshStandardMaterial({
    color: 0xff0000,
    metalness: 0.3,
    roughness: 0.5,
  });
  const teapot = new THREE.Mesh(teapotGeometry, teapotMaterial);

  // Create a group and add the teapot
  const sceneGroup = new THREE.Group();
  sceneGroup.add(teapot);
  scene.add(sceneGroup);

  /***************************/
  /***** MINDAR *****/
  /***************************/

  const anchor = mindarThree.addAnchor(0);

  // Scale sceneGroup to 0.5
  sceneGroup.scale.set(0.33, 0.33, 0.33);
  anchor.group.add(sceneGroup);

  // Lighting
  const light = new THREE.DirectionalLight(0xffffff, 1.2);
  light.position.set(-2, 5, 6);
  scene.add(light);

  const ambient = new THREE.AmbientLight(0x404040, 0.2); // softens shadows
  scene.add(ambient);

  const hemiLight = new THREE.HemisphereLight(0xdddddd, 0x404040, 0.2);
  scene.add(hemiLight);

  const fillLight = new THREE.DirectionalLight(0xdddddd, 0.6);
  fillLight.position.set(-5, -5, -5);
  fillLight.intensity = 0.4;
  scene.add(fillLight);

  const fillLight2 = new THREE.DirectionalLight(0xdddddd, 0.6);
  fillLight2.position.set(11, -7, -7);
  // reduce intensity
  fillLight2.intensity = 0.3;
  scene.add(fillLight2);

  const start = async () => {
    await mindarThree.start();
    renderer.setAnimationLoop(() => {
      // Rotate the teapot
      teapot.rotation.x += rotationAmount;
      teapot.rotation.y += rotationAmount;

      // Apply touch rotation to the sceneGroup
      sceneGroup.rotation.y -= XADD;
      sceneGroup.rotation.x += YADD;

      renderer.render(scene, camera);
    });
  };

  const startButton = document.querySelector('#startButton');
  const stopButton = document.querySelector('#stopButton');

  startButton.addEventListener('click', () => {
    document.querySelector('#mindar-controls').classList.toggle('hidden');
    start();
    document.querySelector('#text-overlay').classList.toggle('hidden');
  });

  stopButton.addEventListener('click', () => {
    mindarThree.stop();
    mindarThree.renderer.setAnimationLoop(null);
    document.querySelector('#mindar-controls').classList.toggle('hidden');
  });
}
