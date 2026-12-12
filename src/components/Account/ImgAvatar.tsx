import { useState } from "react";
import avatarList from "../../avatarList.json";

type Props = {
    path?: string,
    onEdit: (state: boolean) => void
}

export const ImgAvatar = ({ path, onEdit }: Props) => {
    const [isEditing, setIsEditing] = useState(false);
    const imgSrc = avatarList.find((i) => (i.id === path));
    return (
        <div className="avatar-wrapper">
            <img src={imgSrc?.src} alt="avatar" />
            <div className="avatar-overlay">
                {isEditing &&
                    <>
                        {onEdit(true)}
                        <div className="field-actions">
                            <button className="field-btn field-btn--save" type="button" onClick={() => { setIsEditing(false) }}>Save</button>
                        </div>

                    </>
                }
                {!isEditing &&
                    <>
                        {onEdit(false)}
                        <button className="icon-btn" type="button" onClick={() => { setIsEditing(true) }}>Edit</button>
                    </>
                }
            </div>
        </div>
    );
}