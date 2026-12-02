// JSON
// JavaScript Object Notation

const planICC = {
    "codigo": "IF0103",
    "nombre": "Ingeniería en Ciencias de la Computación",
    "bloques": [
        {
            "id" : 1,
            "roman": "I",
            "asignaturas": [
                {
                    "codigo": "MT101",
                    "nombre": "Matemáticas",
                    "creditos": 4,
                    "requisitos": []
                },
                {
                    "codigo": "ES101",
                    "nombre": "Español",
                    "creditos": 3,
                    "requisitos": []
                },
                {
                    "codigo": "FI101",
                    "nombre": "Filosofía",
                    "creditos": 3,
                    "requisitos": []
                },
                {
                    "codigo": "IF101",
                    "nombre": "Intro. Ciencias de la Computación",
                    "creditos": 3,
                    "requisitos": []
                },
                {
                    "codigo": "SC101",
                    "nombre": "Sociología",
                    "creditos": 3,
                    "requisitos": []
                }
            ]
        },
        {
            "id" : 2,
            "roman": "II",
            "asignaturas": [
                {
                    "codigo": "ES102",
                    "nombre": "Expresión Oral y Escrita",
                    "creditos": 3,
                    "requisitos": ["ES101"]
                },
                {
                    "codigo": "FI102",
                    "nombre": "El Hombre Frente a la Vida",
                    "creditos": 3,
                    "requisitos": ["FI101"]
                },
                {
                    "codigo": "MT102",
                    "nombre": "Precálculo",
                    "creditos": 4,
                    "requisitos": ["MT101"]
                },
                {
                    "codigo": "IF102",
                    "nombre": "Fundamento y Lógica de Programación",
                    "creditos": 3,
                    "requisitos": ["IF101"]
                },
                {
                    "codigo": "HS101",
                    "nombre": "Historia de Honduras",
                    "creditos": 3,
                    "requisitos": []
                }
            ]
        },
        {
            "id" : 3,
            "roman": "III",
            "asignaturas": [
                {
                    "codigo": "MT201",
                    "nombre": "Estadística I",
                    "creditos": 4,
                    "requisitos": ["MT101"]
                },
                {
                    "codigo": "MT103",
                    "nombre": "Cálculo I",
                    "creditos": 4,
                    "requisitos": ["MT102"]
                },
                {
                    "codigo": "IF103",
                    "nombre": "Estructuras Discretas",
                    "creditos": 3,
                    "requisitos": ["IF102"]
                },
                {
                    "codigo": "IF201",
                    "nombre": "Diseño Gráfico",
                    "creditos": 3,
                    "requisitos": []
                },
                {
                    "codigo": "IF104",
                    "nombre": "Programación Estructurada I",
                    "creditos": 3,
                    "requisitos": ["IF102"]
                }
            ]
        }
    ],
};


function generarPlanDeEstudios ( containerId, planData ) {
    const container = document.getElementById(containerId);
    if (container) {
        const h2Elm = document.createElement("H2");
        h2Elm.innerHTML = `${planData.codigo} - ${planData.nombre}`;
        container.appendChild(h2Elm);
        const bloques = planData.bloques.map((blq)=>{
            const blqElm = document.createElement("DIV");
            blqElm.classList.add("bloque");
            const blqTitle = document.createElement("DIV");
            blqTitle.innerHTML = blq.roman;
            blqTitle.classList.add("bloque-title");
            blqElm.appendChild(blqTitle);
            blq.asignaturas.forEach(
                (asg)=>{
                    const asgElm = document.createElement("DIV");
                    asgElm.classList.add("bloque-asignatura");
                    const asgCod = document.createElement("DIV");
                    asgCod.classList.add("bloque-asignatura-cod");
                    asgCod.innerHTML = asg.codigo;
                    asgElm.appendChild(asgCod);
                    const asgNom = document.createElement("DIV");
                    asgNom.classList.add("bloque-asignatura-nom");
                    asgNom.innerHTML=`${asg.nombre} (${asg.creditos})`;
                    asgElm.appendChild(asgNom);
                    blqElm.appendChild(asgElm);
                }
            );
            return blqElm;
        });
        bloques.forEach(b=>container.appendChild(b));
    }
}


document.addEventListener("DOMContentLoaded", ()=>{
    generarPlanDeEstudios("planICC", planICC);
});