'use client'
import Button from "@/components/global/Button";
import {useRouter} from "next/navigation";

const AdventCalenderAd = ({isOpened, handleModal}: { isOpened: boolean, handleModal: () => void }) => {

    const openStyle = isOpened ? "block" : "none";
    const router = useRouter()

    function handleNavigationToAdventKalender() {
        router.push("/advent-kalender")
        handleModal()
    }

    return (
        <div className={ "globalModal" } style={ {display: openStyle} }>
            <div className={ "globalModalInner" }>
                <div className={ "globalModalBody" }>
                    <div style={ {color: "red"} }>
                        <Button type={ "submit" } title={ "Schließen" } action={ handleModal }/>
                    </div>
                    <div style={ {display: "flex", alignItems: "center", paddingBottom: 20} }></div>
                    <h3>Adventkalender</h3>
                    <p>Ich habe für Euch 24 kleine Überraschungen in meinem Adventskalender. Lasst Euch überrachen.</p>
                    <div style={ {display: "flex", alignItems: "center", paddingBottom: 20} }></div>
                    <Button title="Öffnen" action={ handleNavigationToAdventKalender } type={ "submit" }/>
                </div>
            </div>
        </div>
    );
}

export default AdventCalenderAd;