"use server"

import type { ApplicationFormData, JobFormData } from "@/lib/job"
import { protectedMutation } from "../core/server"


const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export default async function postJob(data: JobFormData) {

    const api = `${BASE_URL}/jobs`

    const res = await protectedMutation(api, "POST", data)
    if (!res.ok) {
        throw new Error("Failed to publish job")
    }
    return res.json()
}


 export const deleteJob = async (_id : string) => {

    const res = await fetch(`${BASE_URL}/jobs/${_id}`,{
        method : "DELETE"
    })

    if (!res.ok) {
        throw new Error("Failed to delete job")
    }

    return res.json()

 }



 export async function updateJob (data : JobFormData, id : string) {

     const res = await fetch(`${BASE_URL}/jobs/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })

    if (!res.ok) {
        throw new Error("Failed to publish job")
    }

    return res.json()



 }



 export async function postApplication (data: ApplicationFormData) {


    const api = `${BASE_URL}/applications`

    const res = await protectedMutation(api, "POST", data)

    

    if (!res.ok) {
        throw new Error("Failed to submit application")
    }

    return res.json()
 }