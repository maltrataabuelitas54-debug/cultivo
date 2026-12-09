import React from "react";

export default function Body(){
    return(
        <main>
            <section className="bg-dark text-white text-center py-5 position-relative" style={{
                backgroundImage:"linear-gradient(rgba(0,0,0,0.75),rgba(0,0,0,0.75)),url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkFz9E92zxbDyJ9t6AVjpLHwGt4WpW98Z577dxdZ3VM1ZgFtacaudrDr2x&s=10')",
                backgroundSize:'cober', backgroundPosition: 'center'
            }}> 
            <div className="container py-5">
                <h1 className="dispay-4 fw-blod">Innovacion Agricola en Cultivos Vertocales</h1>
                <p className="lead mx-auto text-light" style={{maxWidth: "800px"}}>
                    Digitalización y centralización del control de riego, consumo hídrico y seguimiento agrónomico para los productores de Santiago Casandejé. 
                </p>     
            </div>
            </section>
            <section className="conteiner my-5">
                <h2 className="text-center mb-4 text-dark fw-bold">Me gusta la pelicula de el ratatuil 👀</h2>
                <div className="row g-4">
                    
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 border-top border-success border-4">
                            <div className="card-body p-4">
                                <h5 className="card-title text-success fw-bold">💧Control de Riego y Agua💧</h5>
                                <p className="card-text text-muted">Registro manual del consumo hìdrico por cada ciclo de riego, garantisando el ahorro de recurso.👀</p>
                    
                    
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 border-top border-success border-4">
                            <div className="card-body p-4">
                                <h5 className="card-title text-success fw-bold">🪴siembra y cosecha.🪴</h5>
                                <p className="card-text text-muted">siembras y cosechas de el huerto.👀👀</p>
                    
                    
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 border-top border-success border-4">
                            <div className="card-body p-4">
                                <h5 className="card-title text-success fw-bold">👾seguimiento del proseso.👾</h5>
                                <p className="card-text text-muted">seguimiento del proceso de crecimiento.👀👀👀👀👀👀👀👀</p>
                    
                    
                            </div>
                        </div>
                    </div>
                </div>
                <div className="p-4 mt-5 rounded-3 bg-light border border-success border-opacity-25">
                    <h4 className="text-success fw-bold">Impacto Social en Saniago Casandejè</h4>
                    <p className="md-0 text-secondary">
                        Este sistema remplasa las bitacoras manuales por una plataforma accesible y confiable para que familias y productores locales tomen desiciones oportunas 
                    </p>
                </div>
            </section>
        </main>
    );
}