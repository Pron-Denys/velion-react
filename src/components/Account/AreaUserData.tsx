import React, { useState } from "react";

type Props = {
    value: string,
    type: string,
    label: string,
    textError: string,
    onEdit: (text: string) => void,
    isValid: (text: string) => boolean
}

export const AreaUserData = ({ value, type, label, textError, onEdit, isValid }: Props) => {
    const [isDisabled, setDisabl] = useState(false);
    const [draft, setDraft] = useState(value);
    const [error, setError] = useState(false);

    const handleChange = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (value === draft) {
            setDisabl(false);
            return;
        }

        if(isValid(draft)){
            setDisabl(false);
            setError(false)
            onEdit(draft);
        }
        else{
            setError(true);
        }
    }
    return (
        <div className="field-row">
            <p>{label}</p>
            {isDisabled &&
                <>
                    <input className="field-input" type={type} value={draft} onChange={
                        (e: React.ChangeEvent<HTMLInputElement>) => { setDraft(e.target.value) }
                    } />
                    {error && <p className="field-error">{textError}</p>}

                    <div className="field-actions">
                        <button className="field-btn field-btn--save" type="button" onClick={handleChange}>Save</button>
                        <button className="field-btn field-btn--cancel" type="button" onClick={() => {
                            setDisabl(false);
                            setDraft(value);
                            setError(false);
                        }}>Cancel</button>
                    </div>

                </>
            }
            {!isDisabled &&
                <>
                    <span className="field-value">{value}</span>
                    <button className="field-btn" type="button" onClick={() => { 
                        setDisabl(true);
                        setDraft(value);
                        setError(false);
                    }}>Edit</button>
                </>
            }
        </div>
    );
}