import type { Address } from "@/modals/Customer";


interface AddressFormProps {
    title:string;
    address: Address;
    onChange: (field: keyof Address, value: string) => void;
}

export default function AddressForm({ title, address, onChange }: AddressFormProps) {
    return (
    <div className="checkout-form__section">
      <h3>{title}</h3>

      <label>
        <span>Civility</span>
        <select
          value={address.civility}
          onChange={(e) => onChange("civility", e.target.value)}
          
        >
          <option value="">Select</option>
          <option value="mr">Mr.</option>
          <option value="ms">Ms.</option>
        </select>
      </label>

      <label>
        <span>First Name <span className="required-mark">*</span></span>
        <input
          type="text"
          value={address.firstName}
          onChange={(e) => onChange("firstName", e.target.value)}
          required
        />

      </label>

      <label>
        <span>Last Name <span className="required-mark">*</span></span>
        <input
          type="text"
          value={address.lastName}
          onChange={(e) => onChange("lastName", e.target.value)}
          required
        />
      </label>

      <label>
        <span>Company Name</span>
        <input
          type="text"
          value={address.companyName}
          onChange={(e) => onChange("companyName", e.target.value)}
        />
      </label>

      <label>
        <span>Street Address <span className="required-mark">*</span></span>
        <input
          type="text"
          value={address.street}
          onChange={(e) => onChange("street", e.target.value)}
          required
        />
      </label>

      <label>
        <span>Town / City <span className="required-mark">*</span></span>
        <input
          type="text"
          value={address.city}
          onChange={(e) => onChange("city", e.target.value)}
          required
        />
      </label>

      <label>
        <span>State / County <span className="required-mark">*</span></span>
        <input
          type="text"
          value={address.country}
          onChange={(e) => onChange("country", e.target.value)}
          required
        />
      </label>

      <label>
        <span>Postcode / ZIP <span className="required-mark">*</span></span>
        <input
          type="text"
          value={address.zipCode}
          onChange={(e) => onChange("zipCode", e.target.value)}
          required
        />
      </label>
    </div>

    )
}