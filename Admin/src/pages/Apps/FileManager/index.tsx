import BreadCrumb from 'Common/BreadCrumb'
import React, { useEffect, useState } from 'react'
import { Col, Container, Form, Modal, Nav, Row, Tab } from 'react-bootstrap'
import { useFormik } from 'formik';
import * as Yup from "yup";
import MyStorage from './MyStorage'
import Shared from './Shared'
import Recentfile from './Recentfile'
import Starred from './Starred'
import Trash from './Trash'
import { useDispatch, useSelector } from 'react-redux';
import { createSelector } from 'reselect';
import { addfolder as onAddfolder, getfolder as onGetfolder } from 'slices/thunk';
import { ToastContainer } from 'react-toastify';


const FileManager = () => {
    const [folderState, setFolderData] = useState<any>();
    // modal
    const [show, setIsShow] = useState<boolean>(false)
    const handleClose = () => {
        setIsShow(!show);
    };
    const dispatch = useDispatch<any>();

    const selectmanageList = createSelector(
        (state: any) => state.FileManager,
        (list) => ({
            folderList: list.folderList,
        })
    );

    const { folderList } = useSelector(selectmanageList);

    // get data
    useEffect(() => {
        dispatch(onGetfolder())
    }, [dispatch]);

    useEffect(() => {
        setFolderData(folderList)
    }, [folderList])

    const formik: any = useFormik({
        // enableReinitialize : use this flag when initial values needs to be changed
        enableReinitialize: true,

        initialValues: {
            title: '',
        },
        validationSchema: Yup.object({
            title: Yup.string().required("Please provide a folder name."),
        }),
        onSubmit: (values: any) => {
            const newFolder = {
                id: (Math.floor(Math.random() * (30 - 20)) + 20),
                title: values['title'],
                color: (Math.floor(Math.random() * (30 - 20)) + 20) / 2 ? "danger" : "secondary",
                icon: "bi bi-image",
            }
            dispatch(onAddfolder(newFolder));
            formik.resetForm();

            if (values === null) {
                setIsShow(true)
            } else {
                setIsShow(false)
            }
        }
    });

    document.title = "File Manager | Judia - Admin & Dashboard Template"
    return (
        <React.Fragment>
            <Container fluid={true}>
                <BreadCrumb isFile={true} isFileManager={true} isAppOne={true} handleClose={handleClose} />

                {/* Nav Tab */}
                <Tab.Container id="pills-tab" defaultActiveKey="myStorage">
                    <Row>
                        <Col lg={12}>
                            <Row className="crypto-marketplace-nav mb-4 pb-1 mt-5 mt-md-0">
                                <Col lg>
                                    <Nav className="nav-pills mb-4">
                                        <Nav.Item as="li">
                                            <Nav.Link as="button" eventKey="myStorage" >My Storage</Nav.Link>
                                        </Nav.Item>
                                        <Nav.Item as="li">
                                            <Nav.Link as="button" eventKey="sharedWithMe" >Shared with me</Nav.Link>
                                        </Nav.Item>
                                        <Nav.Item as="li">
                                            <Nav.Link as="button" eventKey="recentFile" >Recent File</Nav.Link>
                                        </Nav.Item>
                                        <Nav.Item as="li">
                                            <Nav.Link as="button" eventKey="starredTbas" >Starred</Nav.Link>
                                        </Nav.Item>
                                        <Nav.Item as="li">
                                            <Nav.Link as="button" eventKey="trashTabs" >Trash</Nav.Link>
                                        </Nav.Item>
                                    </Nav>
                                </Col>
                                <Col lg="auto">
                                    <div className="search-box">
                                        <Form.Control
                                            type="text"
                                            className="bg-light border-light"
                                            placeholder="Search for folder, file, audio, music, images etc..."
                                        />
                                        <i className="ri-search-2-line search-icon"></i>
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                    </Row>

                    {/* Tab Content */}

                    <Tab.Content>

                        {/* My Storage */}

                        <MyStorage folderState={folderState} />

                        {/* Shared with me */}

                        <Shared />

                        {/* Recent File */}

                        <Recentfile />

                        {/* Starred */}

                        <Starred />

                        {/* Trash */}

                        <Trash />

                    </Tab.Content>

                </Tab.Container>

            </Container>

            <Modal show={show} onHide={handleClose} className='zoomIn' contentClassName='border-0' centered>
                <Modal.Header className='p-3 bg-success-subtle' closeButton>
                    <Modal.Title as="h5" id="createFolderModalLabel">Create Folder</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form autoComplete="off" className="createfolder-form" id="createfolder-form" onSubmit={formik.handleSubmit}>
                        <div className="mb-4">
                            <Form.Label htmlFor="foldername-input">Folder Name</Form.Label>
                            <Form.Control
                                type="text"
                                id="foldername-input"
                                placeholder="Enter folder name"
                                name="title"
                                value={formik.values.title || ''}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                isInvalid={!!formik.errors.title} />
                            {formik.errors.title && formik.touched.title ? (
                                <Form.Control.Feedback type="invalid"> {formik.errors.title} </Form.Control.Feedback>
                            ) : null}
                        </div>
                        <div className="hstack gap-2 justify-content-end">
                            <button type="button" className="btn btn-ghost-success" onClick={handleClose}><i className="ri-close-line align-bottom"></i> Close</button>
                            <button type="submit" className="btn btn-primary" id="addNewFolder">Add Folder</button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>
            <ToastContainer />
        </React.Fragment>
    )
}

export default FileManager
