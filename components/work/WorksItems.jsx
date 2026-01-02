import React, { useState } from 'react';
import { FaGithub, FaGlobe } from 'react-icons/fa'; // Icônes GitHub et Website

const WorksItems = ({ item }) => {
    const [showModal, setShowModal] = useState(false);

    return (
        <>
            {/* Card */}
            <div
                className='work__card'
                onClick={() => setShowModal(true)}
            >
                <img src={item.image} alt={item.title} className='work__img' />
                <h3 className='work__title'>{item.title}</h3>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="work__modal-backdrop" onClick={() => setShowModal(false)}>
                    <div className="work__modal" onClick={(e) => e.stopPropagation()}>
                        {/* Close button */}
                        <span className="work__modal-close" onClick={() => setShowModal(false)}>
                            &times;
                        </span>

                        {/* Image */}
                        <img src={item.image} alt={item.title} />

                        {/* Title */}
                        <h3>{item.title}</h3>

                        {/* Description */}
                        <p>{item.description}</p>

                        {/* Buttons */}
                        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                            {item.demoUrl && item.demoUrl !== '#' && (
                                <button
                                    onClick={() => window.open(item.demoUrl, '_blank')}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        padding: '0.5rem 1rem',
                                        backgroundColor: '#ff0099',
                                        color: '#fff',
                                        border: 'none',
                                        borderRadius: '0.5rem',
                                        cursor: 'pointer',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    <FaGlobe /> Website
                                </button>
                            )}
                            {item.sourceUrl && item.sourceUrl !== '#' && (
                                <button
                                    onClick={() => window.open(item.sourceUrl, '_blank')}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        padding: '0.5rem 1rem',
                                        backgroundColor: '#333',
                                        color: '#fff',
                                        border: 'none',
                                        borderRadius: '0.5rem',
                                        cursor: 'pointer',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    <FaGithub /> Source
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default WorksItems;