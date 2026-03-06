import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {

apiKey:"APIKEY",

authDomain:"PROJECT.firebaseapp.com",

projectId:"PROJECT"

}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)