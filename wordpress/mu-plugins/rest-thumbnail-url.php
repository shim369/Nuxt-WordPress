<?php
/**
 * Plugin Name: REST Thumbnail URL
 * Description: Adds a `thumbnail_url` field (the featured image URL) to posts in the WordPress REST API.
 */

add_action( 'rest_api_init', function () {
	register_rest_field(
		'post',
		'thumbnail_url',
		array(
			'get_callback'    => function ( $post ) {
				return get_the_post_thumbnail_url( $post['id'], 'full' );
			},
			'update_callback' => null,
			'schema'          => null,
		)
	);
} );
