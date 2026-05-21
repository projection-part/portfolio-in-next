export default function Projects() {

const projects = [
"PicDrive",
"Phishing Simulator",
"Blog Website"
];

return (

<section
id="projects"
className="p-20"
>

<h2 className="text-4xl">
Projects
</h2>

<div className="grid grid-cols-3 gap-6 mt-10">

{projects.map((item)=>(
<div
key={item}
className="border p-6"
>

<h3>{item}</h3>

<p>
Project Description
</p>

</div>
))}

</div>

</section>

);

}