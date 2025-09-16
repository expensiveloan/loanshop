import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer style={{ backgroundColor: '#000', color: '#FFD700', padding: '20px', textAlign: 'center' }}>
            <p>&copy; {new Date().getFullYear()} Loan Shop. All rights reserved.</p>
            <p>
                Join our community on <a href="https://dsc.gg/loanshop" style={{ color: '#FFD700' }}>Discord</a>
            </p>
        </footer>
    );
};

export default Footer;