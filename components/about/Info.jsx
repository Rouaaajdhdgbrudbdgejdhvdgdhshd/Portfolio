// eslint-disable-next-line no-unused-vars
import React from 'react';

const Info = () => {
	return (
		<div className='about__info grid'>
			<div className='about__box'>
				<i className='bx bx-award about__icon'></i>

				<h3 className='about__title'>Experience</h3>
				<span className='about__subtitle'>more than 8 month intership</span>
			</div>

			<div className='about__box'>
				<i className='bx bx-briefcase-alt about__icon'></i>

				<h3 className='about__title'>All was Completed</h3>
				<span className='about__subtitle'>every and any Tasks</span>
			</div>

			<div className='about__box'>
				<i className='bx bx-support about__icon'></i>

				<h3 className='about__title'>Contact</h3>
				<span className='about__subtitle'>Online 24/7</span>
			</div>
		</div>
	);
};

export default Info;
