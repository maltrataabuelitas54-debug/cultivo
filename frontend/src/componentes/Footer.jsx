import React from "react";

export default function Footer(){
    return(
        <footer className="bg-dark text-light pt-5 pb-3 mt-auto">
            <div className="container">
                <div className="row g-4 pb-4 border-bottom border-secondary">
                    <div className="col-md-4">
                        <h5 className="text-white">CECyTEM Jocotitlán</h5>
                        <p className="small text-secondary mb-0">
                            Técnico en programacion<br/>
                            Desarrollo para la comunidad de Santiago Casandejé
                        </p>
                    </div>
                    <div className="col-md-4">
                        <h5 className="text-white">Redes Sociales</h5>
                        <div className="d-flex gap-2 mt-2">
                            <a href="https://facebook.com" target="_blank" className="btn btn-outline-light bnt-sm rounded-circle" rel="noreferrer">FB</a>
                            <a href="https://instragram.com" target="_blank" className="btn btn-outline-light bnt-sm rounded-circle" rel="noreferrer">ING</a>
                            <a href="https://TikTok.com" target="_blank" className="btn btn-outline-light bnt-sm rounded-circle" rel="noreferrer">TK</a>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <h5 className="text-white">Ubicación</h5>
                        <p className="small text-scondary mb-0">
                            Jocotitlán, Estado de México<br/>
                        </p>
                        <div className="mt-3">
                            <iframe 
                                src="https://www.google.com/maps?q=CECyTEM+Jocotitl%C3%A1n&output=embed" 
                                width="100%" 
                                height="200" 
                                style={{ border: 0, borderRadius: "8px" }} 
                                allowFullScreen 
                                loading="lazy"
                                title="Mapa - CECyTEM Jocotitlán"
                            ></iframe>
                        </div>
                    </div>
                </div>
                <div className="text-center pt-3 small text-secondary">
                    ©{new Date().getFullYear()} CECYTEM plantel Jocotitlan. Todos los derechos reservados
                    
                </div>
            </div>
        </footer>
    )
}