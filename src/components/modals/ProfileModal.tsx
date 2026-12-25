import type { ChangeEvent, FormEvent } from "react"
import { Icon } from "../Icon"

type ProfileModalProps = {
  draftName: string
  setDraftName: (value: string) => void
  draftPhoto: string | null
  profileInitials: string
  onSelectPhoto: (event: ChangeEvent<HTMLInputElement>) => void
  onClose: () => void
  onSubmit: (event: FormEvent) => void
}

export function ProfileModal({
  draftName,
  setDraftName,
  draftPhoto,
  profileInitials,
  onSelectPhoto,
  onClose,
  onSubmit,
}: ProfileModalProps) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="expense-modal profile-modal"
        aria-modal="true"
        role="dialog"
        aria-labelledby="edit-profile-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-handle" />
        <div className="modal-header">
          <div>
            <p className="kicker">TU CUENTA</p>
            <h2 id="edit-profile-title">Edita tu perfil</h2>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
          >
            <Icon name="close" size={19} />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="profile-photo-editor">
            <div className="profile-photo-preview">
              {draftPhoto ? (
                <img src={draftPhoto} alt="Vista previa del perfil" />
              ) : (
                profileInitials
              )}
            </div>
            <div>
              <strong>Foto de perfil</strong>
              <span>Elige una imagen desde tu dispositivo.</span>
              <label className="photo-picker">
                <Icon name="camera" size={17} />
                {draftPhoto ? "Cambiar foto" : "Agregar foto"}
                <input
                  accept="image/*"
                  type="file"
                  onChange={onSelectPhoto}
                />
              </label>
            </div>
          </div>

          <label>
            Tu nombre
            <input
              autoFocus
              maxLength={40}
              placeholder="Escribe tu nombre"
              type="text"
              value={draftName}
              onChange={(event) => setDraftName(event.target.value)}
            />
          </label>

          <button className="submit-button" type="submit">
            Guardar cambios
            <Icon name="check" size={18} />
          </button>
        </form>
      </section>
    </div>
  )
}
