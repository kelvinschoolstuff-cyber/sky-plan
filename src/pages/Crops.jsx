import { useEffect, useState } from "react";
import { getCrops } from "../services/CropApi";
import "./Crops.css";

const cropImages = {
  maize:
    "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=900&q=80",
  beans:
    "https://plus.unsplash.com/premium_photo-1726729279950-224b83ae7a75?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  sorghum:
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
  "green grams":
    "https://plus.unsplash.com/premium_photo-1726729279950-224b83ae7a75?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "irish potatoes":
    "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80",
};

function Crops() {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCrops() {
      try {
        const result = await getCrops();
        setCrops(result.data || []);
      } catch (err) {
        setError(err.message || "Unable to load crop information.");
      } finally {
        setLoading(false);
      }
    }

    fetchCrops();
  }, []);

  return (
    <section className="page-section crops-page">
      <div className="crops-header">
        <div>
          <span className="section-eyebrow">CROP KNOWLEDGE</span>
          <h2>Explore your crops</h2>
          <p>
            Learn about growing requirements and management practices for common
            Kenyan crops.
          </p>
        </div>
        {!loading && !error && (
          <div className="crop-count">
            <span>{crops.length}</span>
            <small>crops available</small>
          </div>
        )}
      </div>

      {loading && <p className="crops-message">Loading crops...</p>}

      {error && (
        <p role="alert" className="crops-message crops-error">
          {error}
        </p>
      )}

      {!loading && !error && crops.length === 0 && (
        <p className="crops-message">
          No crop information is currently available.
        </p>
      )}

      {!loading && !error && crops.length > 0 && (
        <div className="crop-grid">
          {crops.map((crop) => {
            const image = cropImages[crop.name?.toLowerCase()];

            return (
              <article className="crop-card" key={crop.id}>
                <div className="crop-card-image">
                  {image ? (
                    <img
                      src={image}
                      alt={`${crop.name} crop`}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : null}
                  <div className="crop-image-overlay" />
                  <span className="crop-card-kicker">GROWING GUIDE</span>
                  <h3>{crop.name}</h3>
                </div>

                <div className="crop-card-body">
                  {crop.description && (
                    <p className="crop-description">{crop.description}</p>
                  )}

                  <div className="crop-details">
                    <div className="crop-detail crop-detail-duration">
                      <span className="crop-detail-icon" aria-hidden="true">
                        ◷
                      </span>
                      <div>
                        <span className="crop-detail-label">
                          Growing duration
                        </span>
                        <p>{crop.growing_duration || "Not available"}</p>
                      </div>
                    </div>

                    <div className="crop-detail">
                      <span className="crop-detail-icon" aria-hidden="true">
                        °C
                      </span>
                      <div>
                        <span className="crop-detail-label">Temperature</span>
                        <p>{crop.suitable_temperature || "Not available"}</p>
                      </div>
                    </div>

                    <div className="crop-detail">
                      <span className="crop-detail-icon" aria-hidden="true">
                        %
                      </span>
                      <div>
                        <span className="crop-detail-label">Rainfall</span>
                        <p>{crop.rainfall_requirements || "Not available"}</p>
                      </div>
                    </div>

                    <div className="crop-detail">
                      <span className="crop-detail-icon" aria-hidden="true">
                        ◌
                      </span>
                      <div>
                        <span className="crop-detail-label">Soil</span>
                        <p>{crop.soil_requirements || "Not available"}</p>
                      </div>
                    </div>
                  </div>

                  <details className="crop-more">
                    <summary>
                      More growing requirements
                      <span aria-hidden="true">+</span>
                    </summary>
                    <div className="crop-more-grid">
                      <div className="crop-detail">
                        <span className="crop-detail-icon" aria-hidden="true">
                          ~
                        </span>
                        <div>
                          <span className="crop-detail-label">
                            Water needs
                          </span>
                          <p>{crop.water_requirements || "Not available"}</p>
                        </div>
                      </div>

                      <div className="crop-detail crop-management">
                        <span className="crop-detail-icon" aria-hidden="true">
                          +
                        </span>
                        <div>
                          <span className="crop-detail-label">
                            Management
                          </span>
                          <p>
                            {crop.management_practices || "Not available"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </details>

                  {crop.disclaimer && (
                    <p className="crop-disclaimer">{crop.disclaimer}</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Crops;

/*
import { useEffect, useState } from "react";
import { getCrops } from "../services/CropApi";

function Crops() {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCrops() {
      try {
        const result = await getCrops();
        setCrops(result.data || []);
      } catch (err) {
        setError(err.message || "Unable to load crop information.");
      } finally {
        setLoading(false);
      }
    }

    fetchCrops();
  }, []);

  return (
    <section className="page-section">
      <h2>Crop information</h2>
      <p>Explore crop information and growing requirements.</p>

      {loading && <p>Loading crops...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && crops.length === 0 && (
        <p>No crop information is currently available.</p>
      )}

      {!loading && !error && crops.length > 0 && (
        <div className="crop-list">
          {crops.map((crop) => (
            <article className="crop-card" key={crop.id}>
              <h3>{crop.name}</h3>
              {crop.description && <p>{crop.description}</p>}

              <p>
                <strong>Growing duration:</strong>{" "}
                {crop.growing_duration || "Not available"}
              </p>
              <p>
                <strong>Suitable temperature:</strong>{" "}
                {crop.suitable_temperature || "Not available"}
              </p>
              <p>
                <strong>Rainfall requirements:</strong>{" "}
                {crop.rainfall_requirements || "Not available"}
              </p>
              <p>
                <strong>Soil requirements:</strong>{" "}
                {crop.soil_requirements || "Not available"}
              </p>
              <p>
                <strong>Water requirements:</strong>{" "}
                {crop.water_requirements || "Not available"}
              </p>
              <p>
                <strong>Management practices:</strong>{" "}
                {crop.management_practices || "Not available"}
              </p>

              {crop.disclaimer && <small>{crop.disclaimer}</small>}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
export default Crops; */
