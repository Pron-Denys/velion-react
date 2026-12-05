import { useState } from "react";

type Props = {
    path: string
}

export const ImgAvatar = ({ path }: Props) => {
    const [isEditing, setIsEditing] = useState(false);
    return (
        <div className="avatar-wrapper">
            <img src={path} alt="avatar" />
            <div className="avatar-overlay">
            {isEditing &&
                <>
                    <div className="field-actions">
                        <button className="field-btn field-btn--save" type="button">Save</button>
                        <button className="field-btn field-btn--cancel" type="button" onClick={() => { setIsEditing(false) }}>Cancel</button>
                    </div>

                </>
            }
            {!isEditing &&
                <>
                    <button className="icon-btn" type="button" onClick={() => { setIsEditing(true) }}>Edit</button>
                </>
            }
        </div>
        </div>
    );
}