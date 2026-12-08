import {styled, Typography} from "@mui/material";
import {Fragment, Suspense, useEffect} from "react";
// import LoadingAPI from "../fragment/LoadingAPI.tsx";
import MuiBox from "@mui/material/Box";
import API from "../../config/connection/main/API.ts";
// import BackEndCrash from "../fragment/BackEndCrash.jsx";
// import LoadingPage from "../fragment/LoadingPage.tsx";
// import {useSelector} from "react-redux";
// import {useLoader} from "../providers/main";
// import type {ActionType} from "../../config/redux/action.ts";
import version from '../../config/version'

const Container = styled(MuiBox)(() =>
({
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'transparent',
}))

// const ErrorPage = lazy(() => import('../fragment/ErrorPage.tsx'))
// const UnsignRoutes = lazy(() => import('./UnsignRoutes.tsx'))

interface UserType
{
    id: string
}
const Application = () =>
{
    useEffect(() =>
    {
        API.GET<UserType>('users').then((users) => console.log(users));
    }, [])
    // const error = useSelector((state: ActionType) => state.value)

    // const { isBackEndReady
        // , isFrontEndReady
    // } = useLoader()
    // const renderRoutes = () => isBackEndReady && !error ? <UnsignRoutes/> : <ErrorPage/>
    const renderRoutes = () => <Fragment/>

    return <Fragment>
        <Fragment/>
        <Typography>Version: <b>{ version }</b></Typography>
        <Container>
            {/*<Suspense fallback={ <LoadingPage/> }>*/}
            <Suspense fallback={ <Fragment/> }>

                {
                    // isFrontEndReady ?
                        renderRoutes()
                        // : <LoadingPage/>
                }
            </Suspense>
        </Container>
    </Fragment>

}
export default Application
