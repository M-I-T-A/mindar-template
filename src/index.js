/*****
Source:
https://github.com/hiukim/mind-ar-js/blob/master/examples/image-tracking/three.html

Documentation:
https://hiukim.github.io/mind-ar-js-doc/more-examples/threejs-image

Image targets Compiler
https://hiukim.github.io/mind-ar-js-doc/tools/compile/
******/

import './style.css';

import { createScene } from './scene';

import * as MINDAR from 'mind-ar/dist/mindar-image-three.prod.js';
import * as THREE from 'three';

const mindarThree = new window.MINDAR.IMAGE.MindARThree({
  container: document.querySelector('#container'),
  imageTargetSrc: './mind/targets.mind',
  filterMinCF: 0.0001,
  filterBeta: 0.001,
  missTolerance: 20,
  warmupTolerance: 5,
});

const { renderer, scene, camera } = mindarThree;

createScene(THREE, mindarThree, renderer, scene, camera);
