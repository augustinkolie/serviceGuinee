import React from 'react';
import { useParams } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';

const ServiceDetail = () => {
    const { id } = useParams();

    return (
        <MainLayout>
            <div className="container mx-auto px-4 py-8 pt-24">
                <h1 className="text-3xl font-bold mb-4">Détails du Service</h1>
                <p>Affichage des détails pour le service ID: {id}</p>
                {/* Contenu à venir */}
            </div>
        </MainLayout>
    );
};

export default ServiceDetail;
