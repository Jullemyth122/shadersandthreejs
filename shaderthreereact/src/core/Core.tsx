import * as THREE from 'three'

// Define the type for CorePlanesProps
export type canvasR = HTMLCanvasElement | null
export type boxR = THREE.BoxGeometry | null
export type planeR = THREE.PlaneGeometry | null
export type circleR = THREE.CircleGeometry | null
export type meshR = THREE.Mesh<THREE.BufferGeometry<THREE.NormalBufferAttributes>, THREE.Material | THREE.Material[]> | null