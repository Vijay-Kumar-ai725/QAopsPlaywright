
module.exports = {

    default: {

        require: [
            'features/support/*.js',
            'features/step-definitions/*.js',
            'features/hooks/*.js'
        ],

        format: [
            'progress'
        ],

        paths: [
            'features/*.feature'
        ]

    }

};
