import { defineCollection,z } from "astro:content";



const certificaciones = defineCollection({
    schema: z.object({
        Nombre :  z.string(),
        Url : z.string(),
        Plataforma : z.string(),
        Tecnologias :z.array( z.string()),
    })
})


const proyectos = defineCollection({
    schema: z.object({
        Nombre :  z.string(),
        Url : z.string().url(),
        Tecnologias :z.array(z.string()),
        Icon : z.string(),
    })
})

export const icons :  {[key:string]:string}={
    golang:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Go_Logo_Blue.svg/1920px-Go_Logo_Blue.svg.png",
    java : "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Duke_%28Java_mascot%29_waving.svg/500px-Duke_%28Java_mascot%29_waving.svg.png",
    javascript :"https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Unofficial_JavaScript_logo_2.svg/500px-Unofficial_JavaScript_logo_2.svg.png",
    python :"https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg",
    typescript:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Typescript_logo_2020.svg/960px-Typescript_logo_2020.svg.png",
    react:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/React.svg/960px-React.svg.png",
    php:"https://upload.wikimedia.org/wikipedia/commons/2/2a/Php-logo.png",
    spring :"https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Spring_Boot.svg/960px-Spring_Boot.svg.png",
    latex:"https://upload.wikimedia.org/wikipedia/commons/9/92/LaTeX_logo.svg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original",
    Coursera :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1-LQ6W3eW_jVp2Bh8szZOaImoCMS-ihqtWHZbhfogbMsen6YqV0AqJPs&s=10",
    Politecnicodecolombia:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJzT6H5yGpz1Blsr5aSdA9r0-yBFsMY_GHJNPAvpbrDA&s=10",
    Sena:"https://upload.wikimedia.org/wikipedia/commons/d/df/Logotipo_SENA.jpg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original",
    Mintic:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB84HwWQtivdGZ_v_K3qhsUw0peeBAwOVjn8cx_Il3ynf6X7sK02ziDCnp&s=10",
    Cun:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9yblXLEIdum4C3n9P0dPuPXG1SnjunuwqiEL2RDlMIg&s=10",
} 





export const collections ={certificaciones,proyectos}


