<?php
$wplc_ex_url = 'https://ccplugins.co/wplc-api/v4/functions.php';
$wplc_ex_actions_url = 'https://ccplugins.co/wplc-api/v4/ajax-pro.php';

add_filter('http_request_args', 'wplc_cloud_http_request_args', 100, 1);
function wplc_cloud_http_request_args($r) {
    $r['timeout'] = 25;
    return $r;
}
 
add_action('http_api_curl', 'wplc_cloud_http_api_curl', 100, 1);
function wplc_cloud_http_api_curl($handle) {

    curl_setopt( $handle, CURLOPT_CONNECTTIMEOUT, 25 );
    curl_setopt( $handle, CURLOPT_TIMEOUT, 25 );
}


function wplc_cloud_change_chat_status_ex($id, $status, $domain = false){
    global $wplc_ex_url;
    $payload = array( 
                'action' => 'update_chat_status', 
                'domain' => $domain,
                'status' => $status,
                'id' => $id,
                'aid' => get_current_user_id()
            );
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => $payload,
        )
    );
    return $response['body'];
}

function wplc_cloud_chat_messages_ex($cid,$domain,$api){
    global $wplc_ex_url;
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => array( 
                'action' => 'get_chat_messages', 
                'cid' => $cid,
                'domain' => $domain,
                'api_key' => $api
            ),
        )
    );
    if (is_wp_error($response)) {
        exit("There was an error, please refresh this page<br /><br />".print_r($response));
    } else {
        return $response['body'];
    }
}


function wplc_cloud_async_send_msg_ex($cid, $domain, $api, $msg = '', $from = ''){
    global $wplc_ex_actions_url;
    if ($from == '1') {

        $response = wp_remote_post( $wplc_ex_actions_url, array(
                'method' => 'POST',
                'body' => array( 
                    'action' => 'wplc_user_send_msg', 
                    'cid' => $cid,
                    'msg' => $msg,
                    'wplc_extra_data' => array(
                        'domain' => $domain,
                        'api_key' => $api
                    )
                ),
            )
        );
    } else {

        $response = wp_remote_post( $wplc_ex_actions_url, array(
                'method' => 'POST',
                'body' => array( 
                    'action' => 'wplc_admin_send_msg', 
                    'cid' => $cid,
                    'msg' => $msg,
                    'wplc_extra_data' => array(
                        'domain' => $domain,
                        'api_key' => $api
                    )
                ),
            )
        );
    }
    return $response['body'];
}

function wplc_cloud_chat_data_ex($cid,$domain,$api){
    global $wplc_ex_url;
    $payload = array( 
                'action' => 'get_chat_data', 
                'cid' => $cid,
                'domain' => $domain,
                'api_key' => $api
            );
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => $payload,
        )
    );
    if (is_wp_error($response)) {
        exit("Error connecting to the cloud server. Please try again.");
    } else {
        return $response['body'];
    }
}

function wplc_cloud_ma_update_agent_id_ex($cid, $aid){
    global $wplc_ex_url;
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => array( 
                'action' => 'update_agent_id', 
                'cid' => $cid, 
                'aid' => $aid
            ),
        )
    );
    if (is_wp_error($response)) {
        echo "<h1>Couldnt connect to the cloud server</h1>";
    } else {
         return $response['body'];
    }
    
}

function nifty_get_rating_data_ex($cid,$name) {
    global $wplc_ex_url;
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => array( 
                'action' => 'get_rating_data', 
                'cid' => $cid
            ),
        )
    );
    if (is_wp_error($response)) {
        echo "Couldnt connect to the cloud server";
    } else {
         return json_decode($response['body'],true);
    }
   

}
function wplc_cloud_ma_check_if_answered_by_another_agent_ex($cid, $aid){
    global $wplc_ex_url;
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => array( 
                'action' => 'check_if_answered', 
                'cid' => $cid, 
                'aid' => $aid
            ),
        )
    );
    return $response['body'];
}
function wplc_cloud_return_chat_messages_ex($cid){
    global $wplc_ex_url;
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => array( 
                'action' => 'return_chat_messages', 
                'cid' => $cid
            ),
        )
    );
    return $response['body'];
}

function wplc_cloud_pro_admin_display_history_ex(){
    global $wplc_ex_url;
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => array( 
                'action' => 'admin_display_history',
                'url' => admin_url('admin.php?page=wplivechat-menu&action=history&cid='),
                'domain' => get_option('siteurl'),
                'api' => get_option('wp-live-chat-support-cloud-server_key')
            )            
        )
    );
    return $response['body'];

}


function wplc_cloud_pro_admin_download_history_ex(){
    global $wplc_ex_url;
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => array( 
                'action' => 'admin_download_history',
                'url' => admin_url('admin.php?page=wplivechat-menu&action=history'),
                'domain' => get_option('siteurl'),
                'api' => get_option('wp-live-chat-support-cloud-server_key')
            )            
        )
    );
}



function wplc_cloud_pro_admin_delete_history_ex(){
    global $wplc_ex_url;
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => array( 
                'action' => 'admin_delete_history',
                'url' => admin_url('admin.php?page=wplivechat-menu&action=history'),
                'domain' => get_option('siteurl'),
                'api' => get_option('wp-live-chat-support-cloud-server_key')
            )            
        )
    );
}

function wplc_cloud_admin_display_missed_chats_ex(){
    global $wplc_ex_url;
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => array( 
                'action' => 'display_missed_chats',
                'url' => admin_url('admin.php?page=wplivechat-menu&action=history&cid='),
                'domain' => get_option('siteurl'),
                'api' => get_option('wp-live-chat-support-cloud-server_key')
            )            
        )
    );
    return $response['body'];
}


function wplc_cloud_pro_admin_delete_missed_chat_ex(){
    global $wplc_ex_url;
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => array( 
                'action' => 'admin_delete_missed_chats',
                'url' => admin_url('admin.php?page=wplivechat-menu&action=history'),
                'domain' => get_option('siteurl'),
                'api' => get_option('wp-live-chat-support-cloud-server_key')
            )            
        )
    );
}

function wplc_cloud_pro_admin_display_offline_messages_ex(){
    global $wplc_ex_url;
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => array( 
                'action' => 'display_offline_messages',
                'domain' => get_option('siteurl'),
                'api' => get_option('wp-live-chat-support-cloud-server_key')
            )            
        )
    );
    return $response['body'];
}



add_action( "init", "wplc_cloud_additional_hooks", 1 );
function wplc_cloud_additional_hooks() {
    remove_action( "wplc_store_agent_joined_notification", "wplc_hook_control_store_agent_joined_notification", 10, 2 );
    add_action( "wplc_store_agent_joined_notification", "wplc_cloud_hook_control_store_agent_joined_notification", 10, 2 );
}
function wplc_cloud_hook_control_store_agent_joined_notification($data_array, $type_array) {
    global $wplc_ex_url;
    $response = wp_remote_post( $wplc_ex_url, array(
            'method' => 'POST',
            'body' => array( 
                'action' => 'system_notification', 
                'domain' => get_option('siteurl'),
                'api_key' => get_option('wp-live-chat-support-cloud-server_key'),
                'notification_data' => $data_array
            ),
        )
    );
    if (is_wp_error($response)) {
        exit("There was an error, please refresh this page<br /><br />".print_r($response));
    } else {
        return $response['body'];
    }
    return;
}