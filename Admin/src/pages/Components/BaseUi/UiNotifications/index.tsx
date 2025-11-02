import React from "react";
import { Container } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import BootstrapToasts from "./BootstrapToasts";
import ToastPlacement from "./ToastPlacement";
import BorderedwithIcon from "./BorderedwithIcon";
import ToastifyJS from "./ToastifyJS";

const UiNotifications = () => {
    document.title = "Notifications | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Bootstrap UI" title="Notifications" />
                {/* Bootstrap Toasts */}
                <BootstrapToasts />
                {/* Toast Placement */}
                <ToastPlacement />
                {/* Bordered with Icon Toast */}
                <BorderedwithIcon />
                {/* Toastify JS */}
                <ToastifyJS />
            </Container>
        </React.Fragment >
    )
}

export default UiNotifications;