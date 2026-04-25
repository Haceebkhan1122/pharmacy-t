
import React from 'react';
import loader from '../../assets/images/svg/tirzeeLogo.svg'
import Image from 'next/image';

function Loader() {
    return (
        <>
            <div className="custom-loadingWrapper"><Image src={loader} class="gif" alt="loader" /></div>
        </>
    )
}

export default Loader