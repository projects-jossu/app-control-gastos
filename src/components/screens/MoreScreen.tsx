import type { FinanceApp } from "../../hooks/useFinanceApp"
import { Icon } from "../Icon"

type MoreScreenProps = Pick<
  FinanceApp,
  | "profileName"
  | "profilePhoto"
  | "profileInitials"
  | "openProfile"
  | "setActiveTab"
  | "setShowCalendar"
  | "setShowCategoryBrowser"
  | "setBrowsedCategory"
  | "clearAllFinanceData"
>

export function MoreScreen({
  profileName,
  profilePhoto,
  profileInitials,
  openProfile,
  setActiveTab,
  setShowCalendar,
  setShowCategoryBrowser,
  setBrowsedCategory,
  clearAllFinanceData,
}: MoreScreenProps) {
  return (
    <section className="more-screen" aria-label="Más opciones">
      <header className="more-topbar">
        <p className="kicker">TU ESPACIO</p>
        <h1>Más</h1>
      </header>

      <div className="more-content">
        <button className="more-profile" type="button" onClick={openProfile}>
          <span className="more-avatar">
            {profilePhoto ? (
              <img src={profilePhoto} alt="" />
            ) : (
              profileInitials
            )}
          </span>
          <span className="more-profile-copy">
            <small>Tu cuenta</small>
            <strong>{profileName}</strong>
          </span>
          <Icon name="chevron" size={18} />
        </button>

        <section className="more-section" aria-labelledby="more-tools-heading">
          <p className="kicker" id="more-tools-heading">
            ORGANIZA
          </p>
          <div className="more-links">
            <button
              type="button"
              onClick={() => setShowCalendar(true)}
            >
              <span className="more-link-icon calendar">
                <Icon name="calendar" size={19} />
              </span>
              <span>
                <strong>Calendario</strong>
                <small>Consulta tus gastos por día</small>
              </span>
              <Icon name="chevron" size={17} />
            </button>
            <button
              type="button"
              onClick={() => {
                setBrowsedCategory(null)
                setShowCategoryBrowser(true)
              }}
            >
              <span className="more-link-icon categories">
                <Icon name="pie" size={19} />
              </span>
              <span>
                <strong>Categorías</strong>
                <small>Explora tus gastos por categoría</small>
              </span>
              <Icon name="chevron" size={17} />
            </button>
          </div>
        </section>

        <section className="more-section" aria-labelledby="more-history-heading">
          <p className="kicker" id="more-history-heading">
            HISTORIAL Y ANÁLISIS
          </p>
          <div className="more-links">
            <button type="button" onClick={() => setActiveTab("Movimientos")}>
              <span className="more-link-icon movements">
                <Icon name="receipt" size={19} />
              </span>
              <span>
                <strong>Movimientos</strong>
                <small>Revisa y administra tus gastos</small>
              </span>
              <Icon name="chevron" size={17} />
            </button>
            <button type="button" onClick={() => setActiveTab("Resumen")}>
              <span className="more-link-icon summary">
                <Icon name="pie" size={19} />
              </span>
              <span>
                <strong>Resumen mensual</strong>
                <small>Compara ingresos y gastos</small>
              </span>
              <Icon name="chevron" size={17} />
            </button>
          </div>
        </section>

        <section className="more-section" aria-labelledby="more-data-heading">
          <p className="kicker" id="more-data-heading">
            DATOS
          </p>
          <div className="more-links">
            <button
              type="button"
              onClick={() => {
                if (
                  window.confirm(
                    "¿Quieres borrar todos los gastos, ingresos y el saldo de la alcancía guardados en este dispositivo? Tu perfil se conservará y esta acción no se puede deshacer.",
                  )
                ) {
                  clearAllFinanceData()
                }
              }}
            >
              <span className="more-link-icon danger">
                <Icon name="trash" size={19} />
              </span>
              <span>
                <strong>Limpiar gastos e ingresos</strong>
                <small>Borra gastos, ingresos y alcancía</small>
              </span>
              <Icon name="chevron" size={17} />
            </button>
          </div>
        </section>
      </div>
    </section>
  )
}