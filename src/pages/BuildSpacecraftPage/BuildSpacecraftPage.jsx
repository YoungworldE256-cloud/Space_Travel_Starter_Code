import { useState } from "react";
import { useNavigate } from "react-router-dom";

import SpaceTravelApi from "../../services/SpaceTravelApi";

function BuildSpacecraftPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    capacity: "",
    description: "",
    pictureUrl: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(evt) {
    const { name, value } = evt.target;

    setFormData(currData => ({
      ...currData,
      [name]: value,
    }));
  }

  function validateForm() {
    const validationErrors = {};

    if (!formData.name.trim()) {
      validationErrors.name = "Name is required.";
    }

    if (!formData.capacity) {
      validationErrors.capacity = "Capacity is required.";
    }

    if (!formData.description.trim()) {
      validationErrors.description = "Description is required.";
    }

    return validationErrors;
  }

  async function handleSubmit(evt) {
    evt.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    await SpaceTravelApi.buildSpacecraft({
      name: formData.name,
      capacity: Number(formData.capacity),
      description: formData.description,
      pictureUrl: formData.pictureUrl || undefined,
    });

    navigate("/spacecrafts");
  }

  return (
    <section>
      <button onClick={() => navigate(-1)}>← Go Back</button>

      <h1>Build Spacecraft</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p>{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="capacity">Capacity</label>
          <input
            id="capacity"
            name="capacity"
            type="number"
            value={formData.capacity}
            onChange={handleChange}
          />
          {errors.capacity && <p>{errors.capacity}</p>}
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
          {errors.description && <p>{errors.description}</p>}
        </div>

        <div>
          <label htmlFor="pictureUrl">Picture URL</label>
          <input
            id="pictureUrl"
            name="pictureUrl"
            value={formData.pictureUrl}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Build Spacecraft</button>
      </form>
    </section>
  );
}

export default BuildSpacecraftPage;