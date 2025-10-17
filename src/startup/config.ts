
//This is the seperation of config from index. This file includes:
//config
export default (): void => {
  // Ensure JWT_SECRET is available
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET environment variable is not set');
  }

};
