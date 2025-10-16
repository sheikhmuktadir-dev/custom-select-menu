import { useState } from "react";
import Style from "./dropdown.module.css";
import SelectButton from "./SelectButton";
import SelectOption from "./SelectOption";

export default function SelectMenu() {
  const [isDropDownOpen, setDropdownOpen] = useState(null);
  const [propertyType, setPropertyType] = useState();
  const [locationType, setLocationType] = useState();

  const property = ["Apartment", "Independent House", "Bungalow", "Farmhouse"];
  const location = ["Abu Dhabi", "Dubai", "Sharjah"];

  return (
    <div className={Style.customSelectMenuArea}>
      <div className={Style.customSelectMenu}>
        {/* dropdown one */}
        <SelectButton
          dropDownOpen={isDropDownOpen}
          setDropdownOpen={setDropdownOpen}
          selectedDropdownData={propertyType}
          defaultPlaceholder="Select Property"
          defaultCheckValue="property"
        />

        <SelectOption
          dropDownOpen={isDropDownOpen}
          setDropdownOpen={setDropdownOpen}
          optionListData={property}
          defaultCheckValue="property"
          optionSelectedData={setPropertyType}
        />
      </div>

      {/* dropdown two */}
      <div className={Style.customSelectMenu}>
        <SelectButton
          dropDownOpen={isDropDownOpen}
          setDropdownOpen={setDropdownOpen}
          selectedDropdownData={locationType}
          defaultPlaceholder="Select Location"
          defaultCheckValue="location"
        />

        <SelectOption
          dropDownOpen={isDropDownOpen}
          setDropdownOpen={setDropdownOpen}
          optionListData={location}
          defaultCheckValue="location"
          optionSelectedData={setLocationType}
        />
      </div>
    </div>
  );
}
