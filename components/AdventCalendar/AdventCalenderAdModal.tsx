'use client'
import {useState} from "react";
import Button from "@/components/global/Button";
import AdventCalenderAd from "@/components/AdventCalendar/AdventCalenderAd";


const AdventCalenderAdModal = () => {

    const [isOpened, setIsOpened] = useState(true);

    function toggleModal() {
        console.log("toggled")
        setIsOpened(!isOpened);
    }
    return (
        <>
            <Button type="submit" action={toggleModal} title={"Kalender abonnieren"}/>
            <AdventCalenderAd isOpened={isOpened} handleModal={toggleModal} /></>
    )
}

export default AdventCalenderAdModal