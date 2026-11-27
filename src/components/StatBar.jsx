export default function StatBar(
    {name,current,max,type}
){
    const tauxdeRemplissage = (current/max)*100

    return <div className={'stat-bar stat-bar--${type}'}>
        <div className={"stat-bar__label"}>
            <span className={"Stat-bar__name"}>{name}</span>
            <span className={"Stat-bar__value"}>{current}/{max}</span>
        </div>
        <div className={"stat-bar__track"}>
            <div className={"stat-bar__fill"}
                    style={{width: `${tauxdeRemplissage}%`}}></div>
        </div>
    </div>

}