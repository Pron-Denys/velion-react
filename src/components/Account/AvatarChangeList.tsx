import avatarList from "../../avatarList.json";
import "./AvatarList.css"

type Props = {
    id?: string,
    setId: (id: string) => void
}

export const AvatarChangeList = ({ id, setId }: Props) => {
    const handleSelect = (avatarId: string) => {
        setId(avatarId);
    }
    return (
        <div className="avatar-grid">
            {avatarList.map((i) => {
                const isSelected = i.id === id;

                return (
                    <button
                        key={i.id}
                        type="button"
                        onClick={() => handleSelect(i.id)}
                        className={`avatar-grid__item ${isSelected ? "avatar-grid__item--selected" : ""}`}
                    >
                        <img className="avatar-grid__img" src={i.src} alt="avatar" />
                    </button>
                );
            })}
        </div>
    );
}