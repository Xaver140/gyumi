import express from 'express';
import pool from './gyumi.js';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.SERVERPORT || 3000;
// GET /fruits – Az összes gyümölcs lekérdezése. 
app.get('/fruits', async (req, res) => {
    try
    {
        const [rows] = await pool.query('SELECT * FROM gyumolcs');
        res.json(rows);
    } catch (err){
        console.error(err);
        res.status(500).json({ error: err.message});
    }
});
//GET /fruits/:id – Egy adott gyümölcs lekérdezése ID alapján.
app.get('/fruits/:id', async (req, res) => {
    try
    {
        const [rows] = await pool.query('SELECT * FROM gyumolcs WHERE gyumolcsid = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Gyümölcs nem található'});
        res.json(rows[0]);
    } catch (err){
        console.error(err);
         res.status(500).json({ error: err.message});
    }
});
//POST /fruits – Új gyümölcs hozzáadása.
app.post('/fruits', async (req, res) => {
    const {nev, megjegyzes, nev_eng, alt_szoveg, src} = req.body;
    try {
        const [rows] = await pool.query('INSERT INTO gyumolcs (nev, megjegyzes, nev_eng, alt_szoveg, src) VALUES (?, ?, ?, ?, ?)', [nev, megjegyzes, nev_eng, alt_szoveg, src]);
        res.status(201).json({ id: rows.insertId, nev, megjegyzes, nev_eng, alt_szoveg, src });
    }catch (err) {console.error(err);
         res.status(500).json({ error: err.message});
    }
});
//PUT /fruits/:id – Egy meglévő gyümölcs adatainak frissítése. 
app.put('/fruits/:id', async (req, res) =>{ 
    const {nev, megjegyzes, nev_eng, alt_szoveg, src} = req.body;
    try {
        const [result] = await pool.query('UPDATE gyumolcs SET nev = ?, megjegyzes = ?, nev_eng = ?, alt_szoveg = ?, src = ? WHERE gyumolcsid = ?', [nev, megjegyzes, nev_eng, alt_szoveg, src, req.params.id]);
        res.json({ id: req.params.id, nev, megjegyzes, nev_eng, alt_szoveg, src }); 
    }catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message});
    }
});
//DELETE /fruits/:id – Egy gyümölcs törlése.
app.delete('/fruits/:id', async (req, res) => { 
    try {
         const [result] = await pool.query('DELETE FROM gyumolcs WHERE gyumolcsid = ?', [req.params.id]);
         if (result.affectedRows === 0) 
            return res.status(404).json({ error: 'Gyümölcs nem található'});
         res.json({ message: 'Gyümölcs törölve' }); 
        }catch (err) {
             res.status(500).json({ error: err.message});
        } 
});
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
})
