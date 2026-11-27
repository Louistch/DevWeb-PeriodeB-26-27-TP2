import StatBar from "./StatBar.jsx";

const StatsDefaults = [
    {name:"Vitesse",current:125,max:1000,type:"stamina"},
    {name:"Compte-tour",current:125,max:1000,type:"mana"},
]

export default function StatBars() {

    return (
        statdefaults.map((stat)=>{
            return <StatBar {...stat} />
        })
    );

}