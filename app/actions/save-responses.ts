'use server'

import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function saveQuizResponses(responses: any) {
    try {
        const { error } = await supabase
            .from('quiz_responses')
            .insert({
                responses,
            })

        if (error) throw error

        return { success: true }
    } catch (err) {
        console.error('Supabase error:', err)
        return { success: false }
    }
}
