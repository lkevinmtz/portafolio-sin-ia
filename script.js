const contenedor = document.getElementById('modelo-3d');

const escena = new THREE.Scene();
const camara = new THREE.PerspectiveCamera(45, contenedor.clientWidth / contenedor.clientHeight, 0.1, 100);
camara.position.z = 5;

const renderizador = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderizador.setSize(contenedor.clientWidth, contenedor.clientHeight);
contenedor.appendChild(renderizador.domElement);

const controles = new THREE.OrbitControls(camara, renderizador.domElement);
controles.enableDamping = true;
controles.enablePan = false;

const material = new THREE.MeshBasicMaterial({ color: 0xdddddd });
const persona = new THREE.Group();

const cabeza = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 16), material);
cabeza.position.y = 1.35;
persona.add(cabeza);

const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.2, 8), material);
torso.position.y = 0.4;
persona.add(torso);

const brazoIzq = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 8), material);
brazoIzq.position.set(-0.35, 0.65, 0);
brazoIzq.rotation.z = Math.PI / 4;
persona.add(brazoIzq);

const brazoDer = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 8), material);
brazoDer.position.set(0.35, 0.65, 0);
brazoDer.rotation.z = -Math.PI / 4;
persona.add(brazoDer);

const piernaIzq = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.1, 8), material);
piernaIzq.position.set(-0.25, -0.65, 0);
piernaIzq.rotation.z = -Math.PI / 10;
persona.add(piernaIzq);

const piernaDer = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.1, 8), material);
piernaDer.position.set(0.25, -0.65, 0);
piernaDer.rotation.z = Math.PI / 10;
persona.add(piernaDer);

escena.add(persona);

function animar() {
    requestAnimationFrame(animar);
    persona.rotation.y += 0.005;
    controles.update();
    renderizador.render(escena, camara);
}

animar();

const btnTema = document.getElementById('btn-tema');
const iconoTema = btnTema.querySelector('i');

btnTema.addEventListener('click', () => {
    document.body.classList.toggle('claro');
    const esClaro = document.body.classList.contains('claro');
    iconoTema.className = esClaro ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    material.color.setHex(esClaro ? 0x222222 : 0xdddddd);
});
