import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { isSupabaseConfigured, supabaseUrl, supabasePublishableKey } from './supabase.js'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', async (req, res) => {
    let supabaseStatus = isSupabaseConfigured ? 'configured' : 'missing-env'

    if (isSupabaseConfigured) {
        try {
            const response = await fetch(`${supabaseUrl}/auth/v1/health`, {
                headers: { apikey: supabasePublishableKey },
            })
            supabaseStatus = response.ok ? 'connected' : `error (${response.status})`
        } catch {
            supabaseStatus = 'unreachable'
        }
    }

    res.json({
        status: 'ok',
        message: 'LexAI server running',
        supabase: supabaseStatus,
    })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))