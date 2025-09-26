
import React from 'react';


function Hero() {
    return ( 
        <section className='container-fluid' id='supportHero'>
            <div className='p-5' id='supportWrapper'>
                <h4  >Support Portal</h4>
                <a href='' style={{color:"white"}}>Track tickets</a>
            </div>

            <div className='row p-5 m-3' style={{marginLeft:"40px"}}>
                <div className='col-6 p-5  '>
                    <h1 className='fs-3'>Search for an answer or browse help topics to create a ticket</h1><br />
                    <input placeholder='Eg: how do i activate F&O,why is my order getting rejected...' /><br /><br />
                    <a href=''>Track account opening    </a><br /><br />
                    <a href=''>Track segment activation</a><br /><br />
                    <a href=''>Intraday margins</a><br /><br />
                    <a href=''>Kite user manual</a><br /><br />
                </div>
                <div className='col-6 p-5 '>
                    <h1 className='fs-3'>Featured</h1>
                    <ol type='1'>
                        <li><a href=''>Exclusion of F&O contracts on 8 securities from August 29, 2025</a></li><br />
                        <li><a href=''>Revision in expiry day of Index and Stock derivatives contracts</a></li>
                    </ol>
                </div>
            </div>
        </section>
     );
}

export default Hero;