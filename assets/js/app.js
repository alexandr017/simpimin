$(function () {
    $('.js-demo-table').DataTable({
        pageLength: 10,
        lengthMenu: [[10, 25, 50, -1], [10, 25, 50, 'All']],
        order: [],
        language: {
            search: 'Search:',
            lengthMenu: 'Show _MENU_',
            info: 'Showing _START_-_END_ of _TOTAL_',
            paginate: { previous: 'Previous', next: 'Next' },
            zeroRecords: 'No matching records found'
        }
    });

    $(document).on('click', '.js-delete', function (event) {
        event.preventDefault();
        if (!window.confirm('Are you sure you want to delete this item?')) {
            return;
        }

        window.alert('Demo action: item deleted.');
    });
});
