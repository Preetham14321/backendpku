import { Connection } from 'mongoose';
import cron from './cron';
import colors from 'colors';

const constants = {
	db: undefined as Connection | undefined,
	cron: undefined as (typeof cron | undefined),
	colors: undefined as (typeof colors | undefined),
	phoneOtpExpiry: 5, // in mins
	emailOtpExpiry: 5, // in mins
};

export default constants;