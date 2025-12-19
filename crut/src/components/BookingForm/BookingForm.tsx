import type { FormDataType } from "../../pages/Bookings/Bookings";
import "./bookingForm.css"

interface BokingFormProps {
    formData: FormDataType;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

function BookingForm({ formData, onChange }: BokingFormProps) {

    return (<form className="form">
        <div className="form-row">
            <div className="form-group half">
                <label>Prénom</label>
                <input
                    type="text"
                    name="firstname"
                    value={formData.firstname}
                    onChange={onChange}
                    required
                    disabled
                />
            </div>

            <div className="form-group half">
                <label>Nom</label>
                <input
                    type="text"
                    name="lastname"
                    value={formData.lastname}
                    onChange={onChange}
                    required
                    disabled
                />
            </div>
        </div>

        <div className="form-group">
            <label>Email</label>
            <input
                type="email"
                name="email"
                value={formData.email}
                onChange={onChange}
                required
                disabled
            />
        </div>

        <div className="form-group">
            <label>Pays</label>
            <select
                name="country"
                value={formData.country}
                onChange={onChange}
                required
                disabled
            >
                <option value="">Selectioner un pays</option>
                <option value="USA">États-Unis</option>
                <option value="UK">Royaume-Uni</option>
                <option value="Canada">Canada</option>
                <option value="Germany">Allemagne</option>
                <option value="France">France</option>
            </select>
        </div>

        <div className="form-group">
            <label>Numéro de téléphone</label>
            <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={onChange}
                required
                disabled
            />
        </div>
    </form>);
}

export default BookingForm;