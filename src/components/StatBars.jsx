import StatBar from "./StatBar.jsx";

const StatsDefaults = [
    {name:"Vitesse",current:125,max:1000,type:"stamina"},
    {name:"Compte-tour",current:125,max:1000,type:"mana"},
    {name:"Temperature",current:90,max:150,type:"hp"},
]

export default function StatBars() {

    return (
        StatsDefaults.map((stat)=>{
            return <StatBar key={stat.name} {...stat} />
        })
    );

}