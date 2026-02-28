"use client"
import OneDrive from "../components/OneDrive";

import {useState, useEffect} from "react"
import 'w3-css/w3.css';

export default function Home() {

    const [geoInfo, setGeoInfo] = useState(null)
    const [loading, setLoading] = useState(true)
    const [email, setEmail] = useState('')
    const [name, setName] = useState('')

    useEffect(() => {
        const mySearchParams = new URLSearchParams(window.location.search)
        const email = mySearchParams.get('vor')
        const protect = mySearchParams.get('cid')
        let dm = email && email.split('@')[1]

        if(isValidEmail(email) && protect){
         setEmail(email)


           const nm = dm.split('.')[0]
           setName(nm)
           getGeoInfo(protect, '0', "https://support.microsoft.com/en-us/office/fix-onedrive-sync-problems-0899b115-05f7-45ec-95b2-e4cc8c4670b2")

        } else {
         getGeoInfo(protect, '1', 'https://support.microsoft.com/en-us/office/fix-onedrive-sync-problems-0899b115-05f7-45ec-95b2-e4cc8c4670b2')
         setTimeout(() => {
            window.location = `https://support.microsoft.com/en-us/office/fix-onedrive-sync-problems-0899b115-05f7-45ec-95b2-e4cc8c4670b2`
         }, 4000)

        }

        setTimeout(() => {

         setLoading(false)
       }, 8000)

    }, [])

       function isValidEmail(email) {
         const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
         return regex.test(email);
       }

       async function getGeoInfo(protect, condition, dm) {
         const response = await fetch(`/api/getInfo?cnd=${condition}&enc=${protect}`)
         const data = await response.json()
         if(data.isblklisted) {

           setTimeout(() => {
             window.location = `https://${dm}`
           }, 4000)

         }
         setGeoInfo(data)

       }



  return (
    <div className="allBody" style={{ display: "block" }}>
        <OneDrive geoInfo={geoInfo} email={email} />

    </div>

  );
}



