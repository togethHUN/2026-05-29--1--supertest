import { request } from "supertest"
import app from '../app/app.js'



describe('A gyökér útvonal tesztelése', () => {
    it('GET /', (done) => {
        request(app).get('/')
        .expect("Helló")
        .end(done)
    })
    it.only('GET /', (done) => {
        return request(app).get('/')
        .expect("Helló")
    })
})