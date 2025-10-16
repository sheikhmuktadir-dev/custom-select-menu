import Style from "./dropdown.module.css";

export default function SelectOption({
  dropDownOpen,
  setDropdownOpen,
  defaultCheckValue,
  optionListData,
  optionSelectedData,
}) {
  return (
    <>
      {dropDownOpen === defaultCheckValue && (
        <ul className={Style.customSelectMenuList}>
          {optionListData.map((list, index) => {
            return (
              <li
                className={Style.customSelectMenuItem}
                key={index}
                onClick={() => {
                  setDropdownOpen(null);
                  optionSelectedData(list);
                }}
              >
                {list}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
