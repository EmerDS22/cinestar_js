/**
 * @type {HTMLElement}
 */
const content = document.getElementById('contenido-interno');

/**
 * @type {string}
 */
const API_URL = 'http://localhost/cinestar_sweb_php';


const mostrarCines = async () => {
    const response = await fetch(`${API_URL}/cines`);
    if (response.ok) {
        const cinesData = await response.json();
        let html = `<br/><h1>Nuestros Cines</h1><br/>`;
        cinesData.data.forEach(cine => {
            html += `
                <div class="contenido-cine">
                    <img src="img/cine/${cine.id}.1.jpg" width="227" height="170"/>
                    <div class="datos-cine">
                        <h4>${cine.RazonSocial}</h4><br/>
                        <span>${cine.Direccion} - ${cine.Detalle}<br/><br/>Teléfono: ${cine.Telefonos}</span>
                    </div>
                    <br/>
                    <a href="#cine/${cine.id}">
                        <img src="img/varios/ico-info2.png" width="150" height="40"/>
                    </a>
                </div>
            `;
        });
        content.innerHTML = html;
    }
};

/**
 * @param {string} id 
 */
const mostrarCine = async (id) => {
    const response = await fetch(`${API_URL}/cines/${id}`);
    if (response.ok) {
        const cineData = (await response.json()).data;
        
        let tarifasHtml = '';
        cineData.tarifas.forEach((tarifa, index) => {
            tarifasHtml += `
                <div class="fila ${index % 2 === 0 ? '' : 'impar'}">
                    <div class="celda-titulo">${tarifa.DiasSemana}</div>
                    <div class="celda">${tarifa.Precio}</div>
                </div>
            `;
        });

        let peliculasHtml = '';
        cineData.peliculas.forEach((pelicula, index) => {
            peliculasHtml += `
                <div class="fila ${index % 2 === 0 ? '' : 'impar'}">
                    <div class="celda-titulo">${pelicula.Titulo}</div>
                    <div class="celda">${pelicula.Horarios}</div>
                </div>
            `;
        });

        const html = `
            <h2>${cineData.RazonSocial}</h2>
            <div class="cine-info">
                <div class="cine-info datos">
                    <p>${cineData.Direccion} - ${cineData.Detalle}</p>
                    <p>Teléfono: ${cineData.Telefonos}</p>
                    <br/>
                    <div class="tabla">${tarifasHtml}</div>
                    <div class="aviso">
                        <p>A partir del 1ro de julio de 2016...</p>
                    </div>
                </div>
                <img src="img/cine/${cineData.id}.2.jpg"/>
                <br/><br/><h4>Los horarios de cada función están sujetos a cambios sin previo aviso.</h4><br/>
                <div class="cine-info peliculas">
                    <div class="tabla">
                        <div class="fila">
                            <div class="celda-cabecera">Películas</div>
                            <div class="celda-cabecera">Horarios</div>
                        </div>
                        ${peliculasHtml}
                    </div>
                </div>
            </div>
            <div>
                <img style="float:left;" src="img/cine/${cineData.id}.3.jpg" alt="Imagen del cine"/>
                <span class="tx_gris">Precios de los juegos: desde S/1.00...<br/><br/><b>CINESTAR</b>, siempre pensando en tí.</span>
            </div>
        `;
        content.innerHTML = html;
    }
};

/**
 * @param {string} tipo 
 */
const mostrarPeliculas = async (tipo) => {
    const response = await fetch(`${API_URL}/peliculas/${tipo}`);
    if (response.ok) {
        const peliculasData = await response.json();
        let html = `<br/><h1>${tipo === 'cartelera' ? 'Cartelera' : 'Próximos Estrenos'}</h1><br/>`;
        peliculasData.data.forEach(pelicula => {
            html += `
                <div class="contenido-pelicula">
                    <div class="datos-pelicula">
                        <h2>${pelicula.Titulo}</h2><br/>
                        <p>${pelicula.Sinopsis}</p>
                        <br/>
                        <div class="boton-pelicula">
                            <a href="#pelicula/${pelicula.id}">
                                <img src="img/varios/btn-mas-info.jpg" width="120" height="30" alt="Ver info"/>
                            </a>
                        </div>
                        <div class="boton-pelicula">
                            <a href="https://www.youtube.com/v/${pelicula.Link}" target="_blank">
                                <img src="img/varios/btn-trailer.jpg" width="120" height="30" alt="Ver trailer"/>
                            </a>
                        </div>
                    </div>
                    <img src="img/pelicula/${pelicula.id}.jpg" width="160" height="226"/><br/><br/>
                </div>
            `;
        });
        content.innerHTML = html;
    }
};

/**
 * @param {string} id
 */
const mostrarPelicula = async (id) => {
    const response = await fetch(`${API_URL}/peliculas/${id}`);
    if (response.ok) {
        const peliculaData = (await response.json()).data;
        const html = `
            <div class="contenido-pelicula">
                <div class="datos-pelicula">
                    <h2>${peliculaData.Titulo}</h2>
                    <p>${peliculaData.Sinopsis}</p>
                    <br/>
                    <div class="tabla">
                        <div class="fila">
                            <div class="celda-titulo">Título Original:</div>
                            <div class="celda">${peliculaData.Titulo}</div>
                        </div>
                        <div class="fila">
                            <div class="celda-titulo">Estreno:</div>
                            <div class="celda">${peliculaData.FechaEstrenoss}</div>
                        </div>
                        <div class="fila">
                            <div class="celda-titulo">Género:</div>
                            <div class="celda">${peliculaData.Geneross}</div>
                        </div>
                        <div class="fila">
                            <div class="celda-titulo">Director:</div>
                            <div class="celda">${peliculaData.Director}</div>
                        </div>
                        <div class="fila">
                            <div class="celda-titulo">Reparto:</div>
                            <div class="celda">${peliculaData.Reparto}</div>
                        </div>
                    </div>
                </div>
                <img src="img/pelicula/${peliculaData.id}.jpg" width="160" height="226"><br/><br/>
            </div>
            <div class="pelicula-video">
                <embed src="https://www.youtube.com/v/${peliculaData.Link}" type="application/x-shockwave-flash" allowscriptaccess="always" allowfullscreen="true" width="580" height="400">
            </div>
        `;
        content.innerHTML = html;
    }
};


const router = () => {
    // Obtiene la ruta del hash, eliminando el # inicial.
    const ruta = window.location.hash.slice(1) || 'peliculas/cartelera';
    const [seccion, id] = ruta.split('/');

    switch (seccion) {
        case 'cines':
            mostrarCines();
            break;
        case 'cine':
            mostrarCine(id);
            break;
        case 'peliculas':
            mostrarPeliculas(id || 'cartelera'); 
            break;
        case 'pelicula':
            mostrarPelicula(id);
            break;
        default:
           
            window.location.hash = '#peliculas/cartelera';
            break;
    }
};


window.addEventListener('DOMContentLoaded', router);

window.addEventListener('hashchange', router);
